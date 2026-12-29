"use server";
import React from "react";
import Link from "next/link";
import {createClient} from "../../app/lib/server";
export default async function Page() {

      const supabase = await createClient();

  const { data: requests, error } = await supabase
    .from("requests")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.log("Error fetching transfers:", error.message);
  }

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-2">All User Transfers</h1>
      {/* <p className="text-gray-500 mb-6">
        Logged in as admin: {adminProfile.username}
      </p> */}

      {!requests || requests.length === 0 ? (
        <p className="text-gray-500">No transfers yet.</p>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {requests.map((transaction) => (
            <div
              key={transaction.id}
              className="p-6 border rounded-lg shadow-sm bg-white w-full hover:shadow-md transition"
            >
              <Link>
                <div className="flex items-center justify-between mb-3">
                  <h2 className="text-xl font-bold text-gray-900">
                    {transaction.name || "Unknown User"}
                  </h2>
                  {/* <span
                    className={`text-xs font-semibold px-2 py-1 rounded-full ${
                      transaction.status === "pending"
                        ? "bg-orange-100 text-orange-600"
                        : transaction.status === "completed"
                        ? "bg-green-100 text-green-600"
                        : "bg-red-100 text-red-600"
                    }`}
                  >
                    {transaction.status}
                  </span> */}
                </div>

                <p className="text-xs text-gray-400 mb-3">
                  {transaction.email}
                </p>

                <div className="space-y-1">
                  <p className="text-sm md:text-[16px] text-gray-600">
                    <span className="font-medium">service:</span>{" "}
                    {transaction.service}
                  </p>

                  <p className="text-sm md:text-[16px] text-gray-600">
                    <span className="font-medium">website_type:</span>{" "}
                    {transaction.website_type}
                  </p>

                  <p className="text-sm md:text-[16px] text-gray-600">
                    <span className="font-medium">link:</span>{" "}
                    {transaction.link}
                  </p>

                  <p className="text-sm md:text-[16px] text-gray-600">
                    <span className="font-medium">start_date:</span>{" "}
                    {transaction.start_date}
                  </p>
                     <p className="text-sm md:text-[16px] text-gray-600">
                    <span className="font-medium">end_date:</span>{" "}
                    {transaction.end_date}
                  </p>
                </div>

                <p className="text-xs md:text-[14px] text-gray-400 mt-3">
                  {new Date(transaction.created_at).toLocaleDateString(
                    "en-NG",
                    {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    }
                  )}
                </p>
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
