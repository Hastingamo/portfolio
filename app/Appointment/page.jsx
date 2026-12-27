// "use client";
// import { useEffect, useState } from "react";

// const field =
//   "w-full rounded-md border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500";

// const websiteTypes = [
//   "Business and corporate",
//   "E-commerce",
//   "Educational",
//   "Entertainment",
//   "Booking and reservation",
//   "Healthcare",
//   "News and media",
//   "Portfolio",
//   "Personal and creative",
//   "Travel and tourism",
// ];

// export default function Page() {
//   const [status, setStatus] = useState("idle"); // idle | loading | success
//   const [error, setError] = useState("");
//   const [service, setService] = useState("");
//   const [startDate, setStartDate] = useState("");
//   const [minDate, setMinDate] = useState("");

//   // Set after mount so a prerendered page never shows a stale date
//   useEffect(() => {
//     setMinDate(new Date().toLocaleDateString("en-CA")); // YYYY-MM-DD, local time
//   }, []);

//   async function handleSubmit(e) {
//     e.preventDefault();
//     const form = e.currentTarget;
//     const data = Object.fromEntries(new FormData(form));
//     data.name = data.name.trim();
//     data.email = data.email.trim();

//     setError("");

//     if (!data.name) {
//       setStatus("idle");
//       setError("Please enter your name.");
//       return;
//     }

//     setStatus("loading");

//     try {
//       const res = await fetch("/api/requests", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(data),
//       });
//       if (!res.ok) throw new Error("Request failed");

//       form.reset();
//       setService("");
//       setStartDate("");
//       setStatus("success");
//     } catch {
//       setStatus("idle");
//       setError("Your request didn't send. Please try again.");
//     }
//   }

//   return (
//     <main className="flex min-h-screen items-center justify-center px-4 py-10">
//       <div className="w-full max-w-md">
//         <h1 className="text-3xl font-semibold">What do you need help with?</h1>
//         <p className="mb-6 mt-2 text-gray-500">
//           Tell me about your project and when you want it done.
//         </p>

//         <form onSubmit={handleSubmit} className="flex flex-col gap-4">
//           <label className="flex flex-col gap-1">
//             Name
//             <input name="name" type="text" autoComplete="name" required maxLength={100} className={field} />
//           </label>

//           <label className="flex flex-col gap-1">
//             Email
//             <input name="email" type="email" autoComplete="email" required maxLength={200} className={field} />
//           </label>

//           <label className="flex flex-col gap-1">
//             Service
//             <select
//               name="service"
//               required
//               value={service}
//               onChange={(e) => setService(e.target.value)}
//               className={field}
//             >
//               <option value="">Select a service</option>
//               <option value="new-website">Build a new website</option>
//               <option value="redesign">Redesign my website</option>
//             </select>
//           </label>

//           <label className="flex flex-col gap-1">
//             Type of website
//             <select name="websiteType" required defaultValue="" className={field}>
//               <option value="">Select a type</option>
//               {websiteTypes.map((type) => (
//                 <option key={type} value={type}>{type}</option>
//               ))}
//             </select>
//           </label>

//           {service === "redesign" && (
//             <label className="flex flex-col gap-1">
//               Current website
//               <input name="link" type="url" placeholder="https://example.com" required className={field} />
//             </label>
//           )}

//           <label className="flex flex-col gap-1">
//             Project start date
//             <input
//               name="startDate"
//               type="date"
//               min={minDate}
//               required
//               onChange={(e) => setStartDate(e.target.value)}
//               className={field}
//             />
//           </label>

//           <label className="flex flex-col gap-1">
//             Project end date
//             <input name="endDate" type="date" min={startDate || minDate} required className={field} />
//           </label>

//           <button
//             type="submit"
//             disabled={status === "loading"}
//             className="rounded-md bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-60"
//           >
//             {status === "loading" ? "Sending..." : "Send request"}
//           </button>

//           {error && <p role="alert" className="text-red-600">{error}</p>}
//           {status === "success" && <p role="status" className="text-green-600">Request sent.</p>}
//         </form>
//       </div>
//     </main>
//   );
// }


"use client";
import { useEffect, useState } from "react";

const field =
  "w-full rounded-lg border border-[#2A2A2A] bg-[#0A0A0A] px-4 py-3 text-white placeholder:text-neutral-500 [color-scheme:dark] transition-colors hover:border-neutral-600 focus:border-[#FFC400] focus:outline-none focus:ring-1 focus:ring-[#FFC400]";

const labelClass = "flex flex-col gap-2 text-sm font-medium text-neutral-200";

const services = [
  { value: "new-website", title: "New website", note: "Build one from scratch" },
  { value: "redesign", title: "Redesign", note: "Improve the one you have" },
];

const websiteTypes = [
  "Business and corporate",
  "E-commerce",
  "Educational",
  "Entertainment",
  "Booking and reservation",
  "Healthcare",
  "News and media",
  "Portfolio",
  "Personal and creative",
  "Travel and tourism",
];

export default function Page() {
  const [status, setStatus] = useState("idle"); // idle | loading | success
  const [error, setError] = useState("");
  const [service, setService] = useState("");
  const [startDate, setStartDate] = useState("");
  const [minDate, setMinDate] = useState("");

  // Set after mount so a prerendered page never shows a stale date
  useEffect(() => {
    setMinDate(new Date().toLocaleDateString("en-CA")); // YYYY-MM-DD, local time
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    data.name = data.name.trim();
    data.email = data.email.trim();

    setError("");

    if (!data.name) {
      setStatus("idle");
      setError("Please enter your name.");
      return;
    }

    setStatus("loading");

    try {
      const res = await fetch("/api/requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Request failed");

      form.reset();
      setService("");
      setStartDate("");
      setStatus("success");
    } catch {
      setStatus("idle");
      setError("Your request didn't send. Please try again.");
    }
  }

  return (
    <main className="min-h-screen bg-slate-950 px-6 py-12 text-white md:py-20">
      <div className="mx-auto grid max-w-5xl gap-10 lg:grid-cols-[2fr_3fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h1 className="text-balance text-4xl font-bold tracking-tight md:text-5xl">
            What do you need help with?
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-neutral-400">
            Tell me about your project and when you want it done.
          </p>
          <div className="mt-8 h-1 w-16 rounded-full bg-[#FFC400]" />
        </div>

        <form
          onSubmit={handleSubmit}
          className="grid gap-6 rounded-2xl border border-[#2A2A2A] bg-[#141414] p-6 sm:grid-cols-2 sm:p-8"
        >
          <fieldset className="sm:col-span-2">
            <legend className="mb-2 text-sm font-medium text-neutral-200">Service</legend>
            <div className="grid gap-3 sm:grid-cols-2">
              {services.map((s) => (
                <label
                  key={s.value}
                  className="cursor-pointer rounded-lg border border-[#2A2A2A] p-4 transition-colors hover:border-neutral-600 has-[:checked]:border-[#FFC400] has-[:checked]:bg-[#FFC400]/10 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-[#FFC400]"
                >
                  <input
                    type="radio"
                    name="service"
                    value={s.value}
                    checked={service === s.value}
                    onChange={(e) => setService(e.target.value)}
                    required
                    className="sr-only"
                  />
                  <span className="block font-semibold">{s.title}</span>
                  <span className="mt-1 block text-sm text-neutral-400">{s.note}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <label className={labelClass}>
            Name
            <input name="name" type="text" autoComplete="name" required maxLength={100} className={field} />
          </label>

          <label className={labelClass}>
            Email
            <input name="email" type="email" autoComplete="email" required maxLength={200} className={field} />
          </label>

          <label className={`${labelClass} sm:col-span-2`}>
            Type of website
            <select name="websiteType" required defaultValue="" className={field}>
              <option value="">Select a type</option>
              {websiteTypes.map((type) => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </label>

          {service === "redesign" && (
            <label className={`${labelClass} sm:col-span-2`}>
              Current website
              <input name="link" type="url" placeholder="https://example.com" required className={field} />
            </label>
          )}

          <label className={labelClass}>
            Start date
            <input
              name="startDate"
              type="date"
              min={minDate}
              required
              onChange={(e) => setStartDate(e.target.value)}
              className={field}
            />
          </label>

          <label className={labelClass}>
            End date
            <input name="endDate" type="date" min={startDate || minDate} required className={field} />
          </label>

          <button
            type="submit"
            disabled={status === "loading"}
            className="rounded-lg bg-[#FFC400] px-6 py-3.5 font-semibold text-black transition hover:bg-[#ffd033] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white disabled:opacity-60 sm:col-span-2"
          >
            {status === "loading" ? "Sending..." : "Send request"}
          </button>

          {error && <p role="alert" className="text-red-400 sm:col-span-2">{error}</p>}
          {status === "success" && (
            <p role="status" className="text-green-400 sm:col-span-2">Request sent.</p>
          )}
        </form>
      </div>
    </main>
  );
}