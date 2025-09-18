import { useState, useEffect } from "react";
import {
    FaUserMd,
    FaUsers,
    FaCalendarCheck,
    FaFlask,
    FaPills,
    FaHospital,
    FaStethoscope,
    FaFileMedical,
    FaFileInvoiceDollar,
    FaBoxes
} from "react-icons/fa";

const AnimatedCounter = ({ target, duration = 2000 }) => {
    const [count, setCount] = useState(0);

    useEffect(() => {
        let start = 0;
        const end = parseInt(target.replace(/\D/g, ""), 10);
        if (isNaN(end)) return;

        const increment = Math.ceil(end / (duration / 50));
        const timer = setInterval(() => {
            start += increment;
            if (start >= end) {
                setCount(end);
                clearInterval(timer);
            } else {
                setCount(start);
            }
        }, 50);

        return () => clearInterval(timer);
    }, [target, duration]);

    return (
        <span>
            {count}
            {target.includes("+") && "+"}
        </span>
    );
};

const Home = () => {
    const [showMore, setShowMore] = useState(false);

    const features = [
        {
            icon: <FaUsers className="text-rose-600 text-4xl mb-4" />,
            title: "Patient Management",
            desc: "Easily manage patient records, admissions, and medical history."
        },
        {
            icon: <FaUserMd className="text-rose-600 text-4xl mb-4" />,
            title: "Doctor Management",
            desc: "Schedule, manage, and track doctors and their specializations."
        },
        {
            icon: <FaCalendarCheck className="text-rose-600 text-4xl mb-4" />,
            title: "Appointments",
            desc: "Book and manage appointments efficiently with real-time tracking."
        },
        {
            icon: <FaFlask className="text-rose-600 text-4xl mb-4" />,
            title: "Lab Management",
            desc: "Track lab tests, requests, and patient results in one dashboard."
        },
        {
            icon: <FaPills className="text-rose-600 text-4xl mb-4" />,
            title: "Pharmacy",
            desc: "Maintain pharmacy inventory, orders, and billing with ease."
        }
    ];

    const moreFeatures = [
        {
            icon: <FaHospital className="text-rose-600 text-4xl mb-4" />,
            title: "Ward Management",
            desc: "Manage hospital wards, bed allocations, and occupancy."
        },
        {
            icon: <FaStethoscope className="text-rose-600 text-4xl mb-4" />,
            title: "Nursing Staff",
            desc: "Organize and manage nursing staff and their schedules."
        },
        {
            icon: <FaFileMedical className="text-rose-600 text-4xl mb-4" />,
            title: "Medical Reports",
            desc: "Generate and manage detailed patient medical reports with history."
        },
        {
            icon: <FaFileInvoiceDollar className="text-rose-600 text-4xl mb-4" />,
            title: "Billing & Payments",
            desc: "Automated billing, invoices, and payment tracking for patients."
        },
        {
            icon: <FaBoxes className="text-rose-600 text-4xl mb-4" />,
            title: "Inventory Management",
            desc: "Manage medicines, equipment, and other hospital stock efficiently."
        }
    ];

    const stats = [
        { value: "150+", label: "Doctors" },
        { value: "1200+", label: "Patients" },
        { value: "500+", label: "Appointments" },
        { value: "300+", label: "Lab Tests" }
    ];

    return (
        <>
            <section className="py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-6">
                    <h2 className="text-4xl font-bold text-center mb-14 text-gray-800">
                        Key Features of Our Platform
                    </h2>

                    <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
                        {[...features, ...(showMore ? moreFeatures : [])].map((feature, index) => (
                            <div
                                key={index}
                                className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition duration-300 border border-gray-100"
                            >
                                <div className="mb-4">{feature.icon}</div>
                                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                                    {feature.title}
                                </h3>
                                <p className="text-gray-600 text-sm leading-relaxed">
                                    {feature.desc}
                                </p>
                            </div>
                        ))}
                    </div>

                    <div className="text-center mt-10">
                        <button
                            onClick={() => setShowMore(!showMore)}
                            className="inline-flex items-center gap-2 px-6 py-2 text-white bg-rose-600 hover:bg-rose-700 rounded-lg shadow transition"
                        >
                            {showMore ? "Show Less" : "Show More"}
                        </button>
                    </div>
                </div>
            </section>

            <section className="bg-white py-16">
                <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center px-6">
                    {stats.map((stat, index) => (
                        <div key={index}>
                            <h3 className="text-4xl font-extrabold text-rose-600">
                                <AnimatedCounter target={stat.value} />
                            </h3>
                            <p className="text-gray-600 mt-2 text-sm">{stat.label}</p>
                        </div>
                    ))}
                </div>
            </section>
        </>
    );
};

export default Home;
