"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { serviceOptions } from "@/lib/content/home";
import { cn } from "@/lib/utils";
import Button from "@/components/ui/Button";
import CountryCodeSelect from "@/components/shared/CountryCodeSelect";

const control = cn(
  "w-full border border-line-2 bg-surface px-3.5 text-sm text-ink outline-0 transition-colors duration-250",
  "placeholder:text-subtle focus:border-accent focus:bg-[#FAF9F6]",
);

interface ProjectFormProps {
  services?: readonly string[];
  defaultService?: string;
}

interface FieldProps {
  id: string;
  label: string;
  required?: boolean;
  optional?: boolean;
  full?: boolean;
  children: ReactNode;
}

function Field({
  id,
  label,
  required,
  optional,
  full,
  children,
}: FieldProps) {
  return (
    <div className={cn(full && "col-span-full")}>
      <label
        htmlFor={id}
        className="mb-1.5 block text-[13px] font-bold tracking-[-0.01em] text-ink"
      >
        {label}{" "}
        {required && (
          <b className="font-bold text-accent">*</b>
        )}
        {optional && (
          <span className="font-medium text-[#7b8798]">
            (Optional)
          </span>
        )}
      </label>

      {children}
    </div>
  );
}

export default function ProjectForm({
  services = serviceOptions,
  defaultService,
}: ProjectFormProps) {
  const [country, setCountry] = useState("US"); // ISO code: US aur Canada dono +1 hain

  const selectedService =
    defaultService && services.includes(defaultService)
      ? defaultService
      : services[0] ?? "";

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // TODO: Connect API / email service
    alert("Thank you! We will get back to you within 24 hours.");

    e.currentTarget.reset();
    setCountry("US");
  };

  return (
    <div className="border border-line bg-[#FAF9F6] px-7 pt-9 pb-[30px] max-xs:px-[18px] max-xs:py-[26px]">
      <h3 className="text-[26px] font-extrabold tracking-[-0.045em] text-ink">
        Let&apos;s Discuss Your Project
      </h3>

      <p className="mt-1.5 border-b border-line-soft pb-[18px] text-[13px] leading-normal font-medium text-copy-soft">
        Share your project requirements and our team will get
        back to you with the right BIM and CAD solution within
        24 hours.
      </p>

      <form
        onSubmit={onSubmit}
        className="mt-[18px] grid grid-cols-2 gap-x-3 gap-y-[26px] max-xs:grid-cols-1 max-xs:gap-5"
      >
        {/* Full Name */}
        <Field id="f-name" label="Full Name" required>
          <input
            id="f-name"
            name="name"
            type="text"
            placeholder="e.g. David Miller"
            required
            autoComplete="name"
            className={cn(control, "h-[34px]")}
          />
        </Field>

        {/* Work Email */}
        <Field id="f-email" label="Work Email" required>
          <input
            id="f-email"
            name="email"
            type="email"
            placeholder="name@company.com"
            required
            autoComplete="email"
            className={cn(control, "h-[34px]")}
          />
        </Field>

        {/* Phone Number */}
        <Field id="f-phone" label="Phone Number" required>
          <div className="relative flex">
            <div className="flex shrink-0 border border-r-0 border-line-2 bg-[#eef2f6]">
              <CountryCodeSelect
                name="countryCode"
                value={country}
                onChange={setCountry}
                buttonClassName="h-full pl-3 text-[13px] font-bold [&>img]:h-[14px] [&>img]:w-[18px]"
              />
            </div>

            <input
              id="f-phone"
              name="phone"
              type="tel"
              placeholder="(555) 000-0000"
              required
              autoComplete="tel-national"
              className={cn(
                control,
                "h-[34px] min-w-0 flex-1"
              )}
            />
          </div>
        </Field>

        {/* Company Name */}
        <Field
          id="f-company"
          label="Firm / Company Name"
          optional
        >
          <input
            id="f-company"
            name="company"
            type="text"
            placeholder="e.g. Foster & Partners"
            autoComplete="organization"
            className={cn(control, "h-[34px]")}
          />
        </Field>

        {/* Service Required */}
        <Field
          id="f-service"
          label="Service Required"
          required
        >
          <select
            id="f-service"
            name="service"
            required
            defaultValue={selectedService}
            className={cn(
              control,
              "h-[38px] cursor-pointer bg-[#FAF9F6]"
            )}
          >
            {services.length === 0 && (
              <option value="" disabled>
                No services available
              </option>
            )}

            {services.map((service) => (
              <option key={service} value={service}>
                {service}
              </option>
            ))}
          </select>
        </Field>

        <div className="max-xs:hidden" />

        {/* Project Details */}
        <Field
          id="f-details"
          label="Project Details & Deliverable Requirements"
          required
          full
        >
          <textarea
            id="f-details"
            name="details"
            rows={4}
            required
            placeholder="Please describe your project type, required LOD, target timeline, and available input drawings/point cloud scans..."
            className={cn(
              control,
              "h-20 resize-y py-3 leading-normal"
            )}
          />
        </Field>

        {/* Submit Button — common Button component (Project Inquiry section jaisa outline).
            href nahi diya -> asli <button type="submit"> banta hai */}
        <div className="col-span-full mt-2.5">
          <Button type="submit" variant="outline">
            Send Project Inquiry
          </Button>
        </div>
      </form>
    </div>
  );
}