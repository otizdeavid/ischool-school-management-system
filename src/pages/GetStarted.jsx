

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import logo from "../assets/klassnova-logo.webp";
import { submitSchoolRegistration } from "../services/schoolRegistrationService";

const initialFormData = {
    school_name: "",
    school_email: "",
    school_phone: "",
    school_address: "",
    city: "",
    state: "",
    education_levels: [],
    admin_full_name: "",
    admin_email: "",
    admin_phone: "",
    student_count: "",
};

const educationOptions = [
    {
        label: "Nursery and Primary",
        value: "nursery_primary",
        levels: ["nursery", "primary"],
    },
    {
        label: "Secondary",
        value: "secondary",
        levels: ["jss", "sss"],
    },
    {
        label: "Nursery, Primary and Secondary",
        value: "all",
        levels: ["nursery", "primary", "jss", "sss"],
    },
];



const inputClass =
    "h-9 w-full min-w-0 rounded-lg border border-slate-200 bg-white px-3 text-sm text-[#1E293B] outline-none transition focus:border-[#08266F] focus:ring-2 focus:ring-blue-100 placeholder:text-slate-400";

const labelClass =
    "mb-1.5 block text-xs font-semibold text-slate-700";

function FormField({ label, htmlFor, children }) {
    return (
        <div className="min-w-0">
            <label htmlFor={htmlFor} className={labelClass}>
                {label}
            </label>
            {children}
        </div>
    );
}

function GetStarted() {
    const [formData, setFormData] = useState(initialFormData);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState({
        type: "",
        text: "",
    });

    useEffect(() => {
        if (
            message.type !== "success" &&
            message.type !== "error"
        ) {
            return;
        }

        const timeoutId = window.setTimeout(() => {
            setMessage({ type: "", text: "" });
        }, 5000);

        return () => window.clearTimeout(timeoutId);
    }, [message.type]);



    const handleEducationChange = (event) => {
        const selectedOption = educationOptions.find(
            (option) => option.value === event.target.value
        );

        setFormData((previous) => ({
            ...previous,
            education_levels: selectedOption
                ? selectedOption.levels
                : [],
        }));

        setMessage({ type: "", text: "" });
    };


    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }));

        setMessage({ type: "", text: "" });
    };



    const handleSubmit = async (event) => {
        event.preventDefault();

        if (formData.education_levels.length === 0) {
            setMessage({
                type: "error",
                text: "Please select at least one education level.",
            });
            return;
        }

        setLoading(true);
        setMessage({ type: "", text: "" });

        try {
            await submitSchoolRegistration(formData);

            setFormData(initialFormData);

            setMessage({
                type: "success",
                text: "Your school registration request has been received. Our team will review it and contact you. Portal access will only be available after approval.",
            });
        } catch (error) {
            console.error("School registration submission failed:", error);

            setMessage({
                type: "error",
                text: "We could not submit your registration. Please check your details and try again.",
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="min-h-screen overflow-x-clip bg-white lg:h-[100svh] lg:min-h-0 lg:overflow-hidden">
            <div className="grid min-h-screen grid-cols-1 lg:h-full lg:min-h-0 lg:grid-cols-2">

                {/* LEFT: Promotional panel */}
                <section className="flex min-h-[260px] items-center justify-center bg-blue-50/70 px-7 py-12 sm:px-12 lg:min-h-0 lg:px-14">
                    <div className="w-full max-w-xl">
                        <p className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-[#75C83D]">
                            Welcome to KlassNova
                        </p>

                        <h1 className="demo-headline-enter text-4xl font-extrabold leading-tight tracking-tight text-[#08266F] sm:text-5xl xl:text-6xl">
                            Take the Next Step Towards Smarter School Management with{" "}
                            <span className="text-[#FF8500]">
                                KlassNova
                            </span>
                        </h1>

                        <div className="mt-7 h-1 w-16 rounded-full bg-[#75C83D]" />
                    </div>
                </section>

                {/* RIGHT: Registration form */}
                <section className="flex min-w-0 items-start justify-center bg-white px-5 py-5 sm:px-10 lg:h-full lg:overflow-y-auto lg:px-10 lg:py-2 xl:px-14">
                    <div className="w-full max-w-xl">

                        {/* Logo */}
                        <div className="mb-3">
                            <Link to="/" aria-label="KlassNova homepage">
                                <img
                                    src={logo}
                                    alt="KlassNova"
                                    className="h-11 w-auto max-w-[190px] object-contain object-left sm:h-12 lg:h-14 lg:max-w-[220px]"
                                />
                            </Link>
                        </div>

                        {/* Form heading */}
                        <div className="mb-3">
                            <h2 className="text-xl font-bold tracking-tight text-[#08266F]">
                                Register Your School
                            </h2>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-3">

                            {/* School information */}
                            <div>
                                <h3 className="mb-2 text-sm font-bold text-[#08266F]">
                                    School Information
                                </h3>

                                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                    <FormField
                                        label="School Name"
                                        htmlFor="school_name"
                                    >
                                        <input
                                            id="school_name"
                                            name="school_name"
                                            type="text"
                                            autoComplete="organization"
                                            placeholder="Enter school name"
                                            value={formData.school_name}
                                            onChange={handleChange}
                                            className={inputClass}
                                            minLength={2}
                                            maxLength={150}
                                            required
                                        />
                                    </FormField>

                                    <FormField
                                        label="School Email"
                                        htmlFor="school_email"
                                    >
                                        <input
                                            id="school_email"
                                            name="school_email"
                                            type="email"
                                            autoComplete="email"
                                            placeholder="school@example.com"
                                            value={formData.school_email}
                                            onChange={handleChange}
                                            className={inputClass}
                                            maxLength={254}
                                            required
                                        />
                                    </FormField>

                                    <FormField
                                        label="School Phone"
                                        htmlFor="school_phone"
                                    >
                                        <input
                                            id="school_phone"
                                            name="school_phone"
                                            type="tel"
                                            autoComplete="tel"
                                            placeholder="School phone number"
                                            value={formData.school_phone}
                                            onChange={handleChange}
                                            className={inputClass}
                                            minLength={7}
                                            maxLength={25}
                                            required
                                        />
                                    </FormField>

                                    <FormField
                                        label="City / Town"
                                        htmlFor="city"
                                    >
                                        <input
                                            id="city"
                                            name="city"
                                            type="text"
                                            autoComplete="address-level2"
                                            placeholder="City or town"
                                            value={formData.city}
                                            onChange={handleChange}
                                            className={inputClass}
                                            minLength={2}
                                            maxLength={100}
                                            required
                                        />
                                    </FormField>

                                    <FormField
                                        label="State"
                                        htmlFor="state"
                                    >
                                        <input
                                            id="state"
                                            name="state"
                                            type="text"
                                            autoComplete="address-level1"
                                            placeholder="e.g. Rivers"
                                            value={formData.state}
                                            onChange={handleChange}
                                            className={inputClass}
                                            minLength={2}
                                            maxLength={100}
                                            required
                                        />
                                    </FormField>

                                    <FormField
                                        label="School Address"
                                        htmlFor="school_address"
                                    >
                                        <input
                                            id="school_address"
                                            name="school_address"
                                            type="text"
                                            autoComplete="street-address"
                                            placeholder="Street address"
                                            value={formData.school_address}
                                            onChange={handleChange}
                                            className={inputClass}
                                            minLength={5}
                                            maxLength={250}
                                            required
                                        />
                                    </FormField>

                                    <FormField
                                        label="Number of Students"
                                        htmlFor="student_count"
                                    >
                                        <input
                                            id="student_count"
                                            name="student_count"
                                            type="number"
                                            min="1"
                                            step="1"
                                            inputMode="numeric"
                                            placeholder="Enter number of students"
                                            value={formData.student_count}
                                            onChange={handleChange}
                                            className={inputClass}
                                            required
                                        />
                                    </FormField>
                                </div>

                                <div className="relative mt-3">
                                    <label
                                        htmlFor="education_levels"
                                        className={labelClass}
                                    >
                                        Education Levels
                                    </label>

                                    <select
                                        id="education_levels"
                                        name="education_levels"
                                        value={
                                            educationOptions.find(
                                                (option) =>
                                                    JSON.stringify(option.levels) ===
                                                    JSON.stringify(formData.education_levels)
                                            )?.value || ""
                                        }
                                        onChange={handleEducationChange}
                                        className={`${inputClass} cursor-pointer`}
                                        required
                                    >
                                        <option value="" disabled>
                                            Select education levels
                                        </option>

                                        {educationOptions.map((option) => (
                                            <option key={option.value} value={option.value}>
                                                {option.label}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            {/* Administrator information */}
                            <div className="border-t border-slate-100 pt-4">
                                <h3 className="mb-3 text-sm font-bold text-[#08266F]">
                                    Proposed School Administrator
                                </h3>

                                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                    <FormField
                                        label="Full Name"
                                        htmlFor="admin_full_name"
                                    >
                                        <input
                                            id="admin_full_name"
                                            name="admin_full_name"
                                            type="text"
                                            autoComplete="name"
                                            placeholder="Administrator's full name"
                                            value={formData.admin_full_name}
                                            onChange={handleChange}
                                            className={inputClass}
                                            minLength={2}
                                            maxLength={100}
                                            required
                                        />
                                    </FormField>

                                    <FormField
                                        label="Administrator Email"
                                        htmlFor="admin_email"
                                    >
                                        <input
                                            id="admin_email"
                                            name="admin_email"
                                            type="email"
                                            autoComplete="email"
                                            placeholder="admin@example.com"
                                            value={formData.admin_email}
                                            onChange={handleChange}
                                            className={inputClass}
                                            maxLength={254}
                                            required
                                        />
                                    </FormField>

                                    <FormField
                                        label="Administrator Phone"
                                        htmlFor="admin_phone"
                                    >
                                        <input
                                            id="admin_phone"
                                            name="admin_phone"
                                            type="tel"
                                            autoComplete="tel"
                                            placeholder="Administrator's phone"
                                            value={formData.admin_phone}
                                            onChange={handleChange}
                                            className={inputClass}
                                            minLength={7}
                                            maxLength={25}
                                            required
                                        />
                                    </FormField>
                                </div>
                            </div>

                            {/* Feedback */}
                            {message.text && (
                                <div
                                    role="status"
                                    aria-live="polite"
                                    className={`rounded-lg border p-3 text-xs leading-5 ${message.type === "success"
                                        ? "border-green-200 bg-green-50 text-green-800"
                                        : "border-red-200 bg-red-50 text-red-700"
                                        }`}
                                >
                                    {message.text}
                                </div>
                            )}

                            <button
                                type="submit"
                                disabled={loading}
                                className="h-10 w-full rounded-lg bg-[#FF8500] px-5 text-sm font-bold text-white transition-colors duration-200 hover:bg-[#08266F] disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                {loading
                                    ? "Submitting Registration..."
                                    : "Submit School Registration"}
                            </button>

                            <p className="text-center text-xs leading-5 text-slate-400">
                                Registration is subject to review and approval.
                                You will receive an invitation if approved.
                            </p>
                        </form>
                    </div>
                </section>
            </div>
        </main>
    );
}

export default GetStarted;