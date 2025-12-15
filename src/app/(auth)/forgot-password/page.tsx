"use client";

import { FormEvent, useState } from "react";
import { Button } from "@/components/base/buttons/button";
import { Form } from "@/components/base/form/form";
import { Input } from "@/components/base/input/input";
import { BackgroundPattern } from "@/components/shared-assets/background-patterns";
import { ChartbyLogoMinimal } from "@/components/foundations/logo/chartby-logo-minimal";

const ForgotPassword = () => {
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);

        const data = Object.fromEntries(new FormData(e.currentTarget));
        const email = data.email as string;

        try {
            // Call your API / NextAuth reset endpoint
            // await fetch("/api/auth/forgot-password", {
            //     method: "POST",
            //     headers: { "Content-Type": "application/json" },
            //     body: JSON.stringify({ email }),
            // });

            setSuccess(true);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="grid min-h-screen grid-cols-1 overflow-hidden bg-primary">
            <div className="flex flex-col bg-primary">
                <div className="flex flex-1 justify-center px-4 py-12 md:items-center md:px-8">
                    <div className="flex w-full flex-col gap-8 sm:max-w-90">
                        <div className="flex flex-col items-center gap-6 text-center">
                            <div className="relative">
                                <BackgroundPattern
                                    pattern="grid"
                                    className="absolute top-1/2 left-1/2 z-0 hidden -translate-x-1/2 -translate-y-1/2 md:block"
                                />
                                <ChartbyLogoMinimal className="relative z-10 size-12" />
                            </div>

                            <div className="flex flex-col gap-2">
                                <h1 className="text-display-xs font-semibold text-primary md:text-display-sm">
                                    Forgot your password?
                                </h1>
                                <p className="text-md text-tertiary">
                                    Enter your email and we’ll send you a reset link.
                                </p>
                            </div>
                        </div>

                        {success ? (
                            <div className="rounded-xl border border-success-200 bg-success-50 p-4 text-center text-sm text-success-700">
                                Password reset link sent. Check your inbox.
                            </div>
                        ) : (
                            <Form onSubmit={handleSubmit} className="flex flex-col gap-6">
                                <Input
                                    isRequired
                                    hideRequiredIndicator
                                    label="Email"
                                    type="email"
                                    name="email"
                                    placeholder="Enter your email"
                                    size="md"
                                />

                                <Button type="submit" size="lg" isLoading={loading}>
                                    Send reset link
                                </Button>
                            </Form>
                        )}

                        <div className="flex justify-center">
                            <Button href="/login" color="link-color" size="md">
                                Back to login
                            </Button>
                        </div>
                    </div>
                </div>

                <footer className="hidden p-8 pt-11 lg:block">
                    <p className="text-sm text-tertiary">© Chartby 2025</p>
                </footer>
            </div>

            {/* <div className="relative z-10 hidden lg:flex">
                <img
                    src="/assets/images/auth-split-img-dark.webp"
                    className="absolute inset-0 size-full object-cover"
                    alt="Decorative background"
                />
            </div> */}
        </section>
    );
};

export default ForgotPassword;
