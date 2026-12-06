
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import logo from "../assets/klassnova-logo.webp";
import { submitDemoRequest } from "../services/demoRequestService";

const initialFormData = {
    applicant_name: "",
    phone: "",
    school_name: "",
    school_email: "",
    proposed_admin_full_name: "",
    proposed_admin_email: "",
    proposed_admin_phone: "",
    school_type: "private",
    education_levels: [],
    state: "",
    city: "",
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
        value: "all_levels",
        levels: ["nursery", "primary", "jss", "sss"],
    },
];



const inputClass =
    "h-11 w-full min-w-0 rounded-lg border border-slate-200 bg-white px-3 text-sm text-[#1E293B] outline-none transition focus:border-[#08266F] focus:ring-2 focus:ring-blue-100 placeholder:text-slate-400";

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

function RequestDemo() {
    const [formData, setFormData] = useState(initialFormData);
    const [educationSelection, setEducationSelection] = useState("");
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

    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }));

        setMessage({ type: "", text: "" });
    };

    const handleEducationChange = (event) => {
        const selectedValue = event.target.value;
        const selectedOption = educationOptions.find(
            (option) => option.value === selectedValue
        );

        setEducationSelection(selectedValue);

        setFormData((previous) => ({
            ...previous,
            education_levels: selectedOption
                ? selectedOption.levels
                : [],
        }));

        setMessage({ type: "", text: "" });
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        if (!formData.education_levels.length) {
            setMessage({
                type: "error",
                text: "Please select your school's education level.",
            });
            return;
        }

        setLoading(true);
        setMessage({ type: "", text: "" });

        try {
            await submitDemoRequest(formData);

            setFormData(initialFormData);
            setEducationSelection("");

            setMessage({
                type: "success",
                text: "Your request has been submitted successfully. Our team will contact you after reviewing it.",
            });
        } catch (error) {
            console.error("Demo request submission failed:", error);

            setMessage({
                type: "error",
                text: "Unable to submit your request. Please try again.",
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
                            Experience Smarter School Management with{" "}
                            <span className="text-[#FF8500]">
                                KlassNova
                            </span>
                        </h1>

                        <div className="mt-7 h-1 w-16 rounded-full bg-[#75C83D]" />
                    </div>
                </section>

                {/* RIGHT: Application form */}
                <section className="flex min-w-0 items-start justify-center bg-white px-5 py-5 sm:px-10 lg:h-full lg:overflow-y-auto lg:px-10 lg:py-2 xl:px-14">
                    <div className="w-full max-w-xl">

                        {/* Logo */}
                        <div className="mb-5">
                            <Link to="/" aria-label="KlassNova homepage">
                                <img
                                    src={logo}
                                    alt="KlassNova"
                                    className="h-11 w-auto max-w-[190px] object-contain object-left sm:h-12 lg:h-14 lg:max-w-[220px]"
                                />
                            </Link>
                        </div>

                        {/* Form heading */}
                        <div className="mb-5">
                            <h2 className="text-2xl font-bold tracking-tight text-[#08266F]">
                                Request a Demo
                            </h2>
                            <p className="mt-1 text-sm text-slate-500">
                                Complete the form to get started.
                            </p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-4">

                            {/* Row 1 */}
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                <FormField
                                    label="Applicant's Full Name"
                                    htmlFor="applicant_name"
                                >
                                    <input
                                        id="applicant_name"
                                        name="applicant_name"
                                        type="text"
                                        autoComplete="name"
                                        placeholder="Full name"
                                        value={formData.applicant_name}
                                        onChange={handleChange}
                                        className={inputClass}
                                        minLength={2}
                                        maxLength={100}
                                        required
                                    />
                                </FormField>

                                <FormField
                                    label="School Email"
                                    htmlFor="email"
                                >
                                    <input
                                        id="email"
                                        name="school_email"
                                        type="email"
                                        autoComplete="email"
                                        placeholder="Email address"
                                        value={formData.email}
                                        onChange={handleChange}
                                        className={inputClass}
                                        maxLength={254}
                                        required
                                    />
                                </FormField>
                            </div>

                            {/* Row 2 */}
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                <FormField
                                    label="Phone Number"
                                    htmlFor="phone"
                                >
                                    <input
                                        id="phone"
                                        name="phone"
                                        type="tel"
                                        autoComplete="tel"
                                        placeholder="Phone number"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        className={inputClass}
                                        minLength={7}
                                        maxLength={25}
                                        required
                                    />
                                </FormField>

                                <FormField
                                    label="School Name"
                                    htmlFor="school_name"
                                >
                                    <input
                                        id="school_name"
                                        name="school_name"
                                        type="text"
                                        placeholder="School name"
                                        value={formData.school_name}
                                        onChange={handleChange}
                                        className={inputClass}
                                        minLength={2}
                                        maxLength={150}
                                        required
                                    />
                                </FormField>
                            </div>

                            {/* Row 3 */}
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                <FormField
                                    label="Education Level"
                                    htmlFor="education_levels"
                                >
                                    <select
                                        id="education_levels"
                                        value={educationSelection}
                                        onChange={handleEducationChange}
                                        className={inputClass}
                                        required
                                    >
                                        <option value="">
                                            Select education level
                                        </option>

                                        {educationOptions.map((option) => (
                                            <option
                                                key={option.value}
                                                value={option.value}
                                            >
                                                {option.label}
                                            </option>
                                        ))}
                                    </select>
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

                            {/* Row 4 */}
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                <FormField
                                    label="State"
                                    htmlFor="state"
                                >
                                    <input
                                        id="state"
                                        name="state"
                                        type="text"
                                        autoComplete="address-level1"
                                        placeholder="State"
                                        value={formData.state}
                                        onChange={handleChange}
                                        className={inputClass}
                                        minLength={2}
                                        maxLength={100}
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
                            </div>

                            {/* Administrator information */}
                            <div className="border-t border-slate-100 pt-4">
                                <h3 className="mb-3 text-sm font-bold text-[#08266F]">
                                    Proposed School Administrator
                                </h3>

                                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                    <FormField
                                        label="Admin Full Name"
                                        htmlFor="admin_full_name"
                                    >
                                        <input
                                            id="admin_full_name"
                                            name="proposed_admin_full_name"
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
                                        label="Admin Email"
                                        htmlFor="admin_email"
                                    >
                                        <input
                                            id="admin_email"
                                            name="proposed_admin_email"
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
                                        label="Admin Phone"
                                        htmlFor="admin_phone"
                                    >
                                        <input
                                            id="admin_phone"
                                            name="proposed_admin_phone"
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
                                className="h-11 w-full rounded-lg bg-[#FF8500] px-5 text-sm font-bold text-white transition-colors duration-200 hover:bg-[#08266F] disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                {loading
                                    ? "Submitting Request..."
                                    : "Submit Demo Request"}
                            </button>

                            <p className="text-center text-xs text-slate-400">
                                Demo access is subject to review and approval.
                            </p>
                        </form>
                    </div>
                </section>
            </div>
        </main>
    );
}

export default RequestDemo;
