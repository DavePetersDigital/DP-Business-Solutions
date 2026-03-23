"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { CheckCircle2, Lock, MapPin, MessageSquare, Zap } from "lucide-react"
import { Chip } from "@/components/ui/Chip"
import { Button } from "@/components/ui/Button"

type FormValues = {
  firstName: string
  lastName: string
  businessName: string
  industry: string
  phone: string
  email: string
  website: string
  challenge: string
  referralSource: string
}

const referralOptions = [
  { value: "", label: "Please select..." },
  { value: "google", label: "Google Search" },
  { value: "linkedin", label: "LinkedIn" },
  { value: "referral", label: "Referral" },
  { value: "social", label: "Social Media" },
  { value: "other", label: "Other" },
]

export function ContactContent() {
  const [submitted, setSubmitted] = useState(false)
  const {
    register,
    handleSubmit,
    formState: { errors },
    trigger,
  } = useForm<FormValues>({
    mode: "onTouched",
    defaultValues: {
      firstName: "",
      lastName: "",
      businessName: "",
      industry: "",
      phone: "",
      email: "",
      website: "",
      challenge: "",
      referralSource: "",
    },
  })

  const onSubmit = () => {
    setSubmitted(true)
  }

  return (
    <>
      <section className="min-h-[44vh] bg-ink pt-[200px]">
        <div className="mx-auto max-w-4xl px-4 pb-14 pt-8 sm:px-6 lg:px-8">
          <Chip variant="white">Get In Touch</Chip>
          <h1 className="text-page-hero mt-6 text-white">
            Let us have an honest conversation about your business
          </h1>
          <p className="mt-6 max-w-2xl text-body-lg text-white/60">
            No sales scripts. No pressure. Just a genuine conversation about where you are at, what
            is holding you back, and whether we are the right partner to help. If we are not, we
            will tell you.
          </p>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[2fr_3fr] lg:gap-16 lg:px-8">
          <div>
            <h2 className="font-heading text-[1.75rem] font-bold text-ink">What to expect</h2>
            <div className="mt-5 space-y-4 font-body text-[0.97rem] font-normal leading-[1.8] text-body">
              <p>
                We start with a free 30-minute strategy call - no obligation. We listen to your
                business, understand your current operations, and give you an honest assessment of
                where AI and automation can make a real difference.
              </p>
              <p>
                You will leave with genuinely useful insight whether you decide to work with us or
                not.
              </p>
            </div>

            <div className="mt-6 flex flex-col gap-3">
              <div className="flex gap-3 rounded-lg border border-border bg-off p-4">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-steel-dark" aria-hidden />
                <div>
                  <p className="font-body text-sm font-semibold text-ink">Brisbane-based</p>
                  <p className="mt-1 text-sm text-body">
                    Happy to meet in person or over video call
                  </p>
                </div>
              </div>
              <div className="flex gap-3 rounded-lg border border-border bg-off p-4">
                <Zap className="mt-0.5 h-5 w-5 shrink-0 text-steel-dark" aria-hidden />
                <div>
                  <p className="font-body text-sm font-semibold text-ink">Fast response</p>
                  <p className="mt-1 text-sm text-body">
                    We respond within a few hours during business hours - usually faster
                  </p>
                </div>
              </div>
              <div className="flex gap-3 rounded-lg border border-border bg-off p-4">
                <MessageSquare className="mt-0.5 h-5 w-5 shrink-0 text-steel-dark" aria-hidden />
                <div>
                  <p className="font-body text-sm font-semibold text-ink">What the call looks like</p>
                  <p className="mt-1 text-sm text-body">
                    30 minutes. No pitch. You ask questions, we give honest answers.
                  </p>
                </div>
              </div>
              <div className="flex gap-3 rounded-lg border border-border bg-off p-4">
                <Lock className="mt-0.5 h-5 w-5 shrink-0 text-steel-dark" aria-hidden />
                <div>
                  <p className="font-body text-sm font-semibold text-ink">No lock-in</p>
                  <p className="mt-1 text-sm text-body">
                    No pressure to commit on the call. No obligation after.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-4 rounded-lg border border-maroon/15 bg-maroon-pale p-4">
              {[
                "Response within a few hours",
                "Free strategy call, no obligation",
                "Honest advice even if we are not the right fit",
              ].map((text) => (
                <div key={text} className="flex min-w-[200px] flex-1 items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-maroon" aria-hidden />
                  <span className="font-body text-sm text-body">{text}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative overflow-hidden rounded-xl border border-border bg-white p-8 shadow-md">
            <div
              className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-maroon to-steel"
              aria-hidden
            />
            {submitted ? (
              <div className="pt-2 text-center">
                <CheckCircle2
                  className="mx-auto mb-4 h-12 w-12 text-maroon"
                  aria-hidden
                />
                <h3 className="font-heading text-[1.45rem] font-bold text-ink">
                  Thanks - we will be in touch shortly!
                </h3>
                <p className="mx-auto mt-4 max-w-md font-body text-sm leading-7 text-body">
                  We will reach out within a few hours to confirm a time for your strategy call.
                  Looking forward to learning about your business.
                </p>
              </div>
            ) : (
              <>
                <h3 className="pt-2 font-heading text-[1.45rem] font-bold text-ink">
                  Book Your Free Strategy Call
                </h3>
                <p className="mb-6 mt-2 font-body text-[0.87rem] text-muted">
                  Fill in a few details and we will be in touch to lock in a time.
                </p>
                <form
                  onSubmit={handleSubmit(onSubmit)}
                  className="space-y-5"
                  noValidate
                >
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="firstName" className="text-label mb-1 block text-ink">
                        First Name *
                      </label>
                      <input
                        id="firstName"
                        type="text"
                        autoComplete="given-name"
                        aria-required="true"
                        aria-invalid={errors.firstName ? "true" : "false"}
                        aria-describedby={errors.firstName ? "firstName-error" : undefined}
                        className={`w-full rounded-md border bg-off px-3.5 py-2.5 text-sm text-ink transition-all outline-none focus:bg-white focus:ring-2 focus:ring-maroon/8 ${
                          errors.firstName ? "border-maroon" : "border-border focus:border-maroon"
                        }`}
                        {...register("firstName", {
                          required: "First name is required",
                          onBlur: () => trigger("firstName"),
                        })}
                      />
                      {errors.firstName ? (
                        <p id="firstName-error" className="mt-1 font-body text-[0.8rem] text-maroon" role="alert">
                          {errors.firstName.message}
                        </p>
                      ) : null}
                    </div>
                    <div>
                      <label htmlFor="lastName" className="text-label mb-1 block text-ink">
                        Last Name
                      </label>
                      <input
                        id="lastName"
                        type="text"
                        autoComplete="family-name"
                        className="w-full rounded-md border border-border bg-off px-3.5 py-2.5 text-sm text-ink transition-all outline-none focus:border-maroon focus:bg-white focus:ring-2 focus:ring-maroon/8"
                        {...register("lastName")}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="businessName" className="text-label mb-1 block text-ink">
                      Business Name
                    </label>
                    <input
                      id="businessName"
                      type="text"
                      autoComplete="organization"
                      className="w-full rounded-md border border-border bg-off px-3.5 py-2.5 text-sm text-ink transition-all outline-none focus:border-maroon focus:bg-white focus:ring-2 focus:ring-maroon/8"
                      {...register("businessName")}
                    />
                  </div>

                  <div>
                    <label htmlFor="industry" className="text-label mb-1 block text-ink">
                      Industry / Type of Business
                    </label>
                    <input
                      id="industry"
                      type="text"
                      placeholder="e.g. Professional services, retail, healthcare..."
                      className="w-full rounded-md border border-border bg-off px-3.5 py-2.5 text-sm text-ink transition-all outline-none focus:border-maroon focus:bg-white focus:ring-2 focus:ring-maroon/8"
                      {...register("industry")}
                    />
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="phone" className="text-label mb-1 block text-ink">
                        Phone *
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        autoComplete="tel"
                        aria-required="true"
                        aria-invalid={errors.phone ? "true" : "false"}
                        aria-describedby={errors.phone ? "phone-error" : undefined}
                        className={`w-full rounded-md border bg-off px-3.5 py-2.5 text-sm text-ink transition-all outline-none focus:bg-white focus:ring-2 focus:ring-maroon/8 ${
                          errors.phone ? "border-maroon" : "border-border focus:border-maroon"
                        }`}
                        {...register("phone", {
                          required: "Phone is required",
                          onBlur: () => trigger("phone"),
                        })}
                      />
                      {errors.phone ? (
                        <p id="phone-error" className="mt-1 font-body text-[0.8rem] text-maroon" role="alert">
                          {errors.phone.message}
                        </p>
                      ) : null}
                    </div>
                    <div>
                      <label htmlFor="email" className="text-label mb-1 block text-ink">
                        Email *
                      </label>
                      <input
                        id="email"
                        type="email"
                        autoComplete="email"
                        aria-required="true"
                        aria-invalid={errors.email ? "true" : "false"}
                        aria-describedby={errors.email ? "email-error" : undefined}
                        className={`w-full rounded-md border bg-off px-3.5 py-2.5 text-sm text-ink transition-all outline-none focus:bg-white focus:ring-2 focus:ring-maroon/8 ${
                          errors.email ? "border-maroon" : "border-border focus:border-maroon"
                        }`}
                        {...register("email", {
                          required: "Email is required",
                          pattern: {
                            value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                            message: "Enter a valid email address",
                          },
                          onBlur: () => trigger("email"),
                        })}
                      />
                      {errors.email ? (
                        <p id="email-error" className="mt-1 font-body text-[0.8rem] text-maroon" role="alert">
                          {errors.email.message}
                        </p>
                      ) : null}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="website" className="text-label mb-1 block text-ink">
                      Website
                    </label>
                    <input
                      id="website"
                      type="text"
                      placeholder="yourwebsite.com.au"
                      className="w-full rounded-md border border-border bg-off px-3.5 py-2.5 text-sm text-ink transition-all outline-none focus:border-maroon focus:bg-white focus:ring-2 focus:ring-maroon/8"
                      {...register("website")}
                    />
                  </div>

                  <div>
                    <label htmlFor="challenge" className="text-label mb-1 block text-ink">
                      What is the biggest challenge in your business right now?
                    </label>
                    <textarea
                      id="challenge"
                      rows={4}
                      placeholder="e.g. Too much time on admin, leads not being followed up, processes that rely too heavily on one person..."
                      className="w-full resize-y rounded-md border border-border bg-off px-3.5 py-2.5 text-sm text-ink transition-all outline-none focus:border-maroon focus:bg-white focus:ring-2 focus:ring-maroon/8"
                      {...register("challenge")}
                    />
                  </div>

                  <div>
                    <label htmlFor="referralSource" className="text-label mb-1 block text-ink">
                      How did you hear about us?
                    </label>
                    <select
                      id="referralSource"
                      className="w-full min-h-[44px] rounded-md border border-border bg-off px-3.5 py-2.5 text-sm text-ink transition-all outline-none focus:border-maroon focus:bg-white focus:ring-2 focus:ring-maroon/8"
                      {...register("referralSource")}
                    >
                      {referralOptions.map((o) => (
                        <option key={o.value || "empty"} value={o.value}>
                          {o.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <Button type="submit" variant="primary" className="w-full">
                    Book My Free Strategy Call
                  </Button>
                  <p className="text-center font-body text-[0.77rem] text-muted">
                    Your details are private. We do not share your information with anyone.
                  </p>
                </form>
              </>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
