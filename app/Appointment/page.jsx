import React from "react";

function Page() {
  return (
    <div>
      <h1>what do you need me for </h1>
      <div className="grid grid-cols-3 gap-4">
        <div>
          <h1>too fix your website</h1>
          <button>
            <a
              href="https://calendly.com/damsii/30min"
              target="_blank"
              rel="noopener noreferrer"
            >
              Schedule an appointment
            </a>
          </button>
        </div>
        <div>
          <h1>too update your website design your website</h1>
          <button>
            <a
              href="https://calendly.com/damsii/30min"
              target="_blank"
              rel="noopener noreferrer"
            >
              Schedule an appointment
            </a>
          </button>
        </div>
      </div>
    </div>
  );
}

export default Page;
