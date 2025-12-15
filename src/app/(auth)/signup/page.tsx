"use client";

import { FormEvent, useState } from "react";
import { Mail01 } from "@untitledui/icons";
import { Button } from "@/components/base/buttons/button";
import { SocialButton } from "@/components/base/buttons/social-button";
import { Form } from "@/components/base/form/form";
import { Input } from "@/components/base/input/input";
import { ChartbyLogo } from "@/components/foundations/logo/chartby-logo";
import ThemeImage from "@/components/main/ThemeImage";
import { ChartbyLogoMinimal } from "@/components/foundations/logo/chartby-logo-minimal";

const getPasswordStrength = (password: string) => {
    const lengthOk = password.length >= 8;
    const hasUpper = /[A-Z]/.test(password);
    const hasSpecial = /[^A-Za-z0-9]/.test(password);

    const passed = [lengthOk, hasUpper, hasSpecial].filter(Boolean).length;

    let label = "Poor";
    let labelClass = "text-utility-error-400";
    let barClass = "bg-utility-error-400";
    let percent = 0;

    if (passed === 1) {
        percent = 33;
    } else if (passed === 2) {
        label = "Fair";
        labelClass = "text-utility-yellow-400";
        barClass = "bg-utility-yellow-400";
        percent = 66;
    } else if (passed === 3) {
        label = "Excellent";
        labelClass = "text-utility-success-400";
        barClass = "bg-utility-success-400";
        percent = 100;
    }

    return {
        hasUpper,
        hasSpecial,
        label,
        labelClass,
        barClass,
        percent,
    };
};

const Signup = () => {
    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
    });

    const strength = getPasswordStrength(form.password);

    const handleSubmitSignupForm = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        console.log("Form data:", form);
    };

    return (
        <section className="grid min-h-screen grid-cols-1 bg-primary lg:grid-cols-2">
            <div className="flex flex-col bg-primary">
                <header className="hidden p-8 lg:block">
                    <ChartbyLogo />
                </header>
                <div className="flex flex-1 justify-center px-4 py-12 md:items-center lg:px-8 lg:py-0">
                    <div className="flex w-full flex-col gap-8 sm:max-w-90">
                        <div className="flex flex-col items-center gap-6 text-center">
                            <div className="relative">
                                {/* <BackgroundPattern pattern="grid" className="absolute top-1/2 left-1/2 z-0 hidden -translate-x-1/2 -translate-y-1/2 md:block" />
                                <BackgroundPattern
                                    pattern="grid"
                                    size="md"
                                    className="absolute top-1/2 left-1/2 z-0 -translate-x-1/2 -translate-y-1/2 md:hidden"
                                /> */}
                                <ChartbyLogoMinimal className="size-10 lg:hidden" />
                            </div>

                            <div className="flex flex-col gap-2 md:gap-3">
                                <h1 className="text-display-xs font-semibold text-primary md:text-display-sm">Sign up</h1>
                                <p className="text-md text-tertiary">Start your 30-day free trial.</p>
                            </div>
                        </div>

                        <Form onSubmit={handleSubmitSignupForm} className="flex flex-col gap-6">
                            <div className="flex flex-col gap-5">
                                <Input
                                    isRequired
                                    hideRequiredIndicator
                                    label="Name"
                                    name="name"
                                    placeholder="Enter your name"
                                    size="md"
                                    value={form.name}
                                    onChange={(value) => setForm({ ...form, name: value })}
                                />
                                <Input
                                    isRequired
                                    hideRequiredIndicator
                                    label="Email"
                                    type="email"
                                    name="email"
                                    placeholder="Enter your email"
                                    size="md"
                                    value={form.email}
                                    onChange={(value) => setForm({ ...form, email: value })}
                                />
                                <Input
                                    isRequired
                                    hideRequiredIndicator
                                    label="Password"
                                    type="password"
                                    name="password"
                                    value={form.password}
                                    onChange={(value) => setForm({ ...form, password: value })}
                                    size="md"
                                    placeholder="Create a password"
                                    hint="Must be at least 8 characters."
                                    minLength={8}
                                />
                                <div className="mt-1 space-y-2">
                                    <div className="flex items-center justify-between">
                                        <p className="text-sm text-secondary">
                                            Password strength: <span className={` ${strength.labelClass}`}>{form.password ? strength.label : "—"}</span>
                                        </p>
                                    </div>

                                    <div className="h-2 w-full overflow-hidden rounded-full bg-quaternary">
                                        <div
                                            className={`h-full rounded-full transition-all duration-200 ${strength.barClass}`}
                                            style={{ width: `${strength.percent}%` }}
                                        />
                                    </div>
                                    <ul className="mt-1 space-y-1 text-[11px]">
                                        <li className="flex items-center gap-2">
                                            <span className={strength.hasUpper ? "text-emerald-400" : "text-red-400"}>{strength.hasUpper ? "✓" : "✕"}</span>
                                            <span className="text-sm text-tertiary">At least one capital letter</span>
                                        </li>
                                        <li className="flex items-center gap-2">
                                            <span className={strength.hasSpecial ? "text-emerald-400" : "text-red-400"}>{strength.hasSpecial ? "✓" : "✕"}</span>
                                            <span className="text-sm text-tertiary">At least one special character</span>
                                        </li>
                                    </ul>
                                </div>
                            </div>

                            <div className="flex flex-col gap-4">
                                <Button type="submit" size="lg">
                                    Get started
                                </Button>
                                <SocialButton social="google" theme="color">
                                    Sign up with Google
                                </SocialButton>
                            </div>
                        </Form>

                        <div className="flex justify-center gap-1 text-center">
                            <span className="text-sm text-tertiary">Already have an account?</span>
                            <Button href="/login" color="link-color" size="md">
                                Log in
                            </Button>
                        </div>
                    </div>
                </div>

                <footer className="hidden justify-between p-8 pt-11 lg:flex">
                    <p className="text-sm text-tertiary">© Chartby 2025</p>

                    <a href="mailto:help@untitledui.com" className="flex items-center gap-2 text-sm text-tertiary">
                        <Mail01 className="size-4 text-fg-quaternary" />
                        support@chartby.com
                    </a>
                </footer>
            </div>

            <div className="overflow-max-lg:hidden relative z-10 hidden lg:flex">
                <ThemeImage />
            </div>
        </section>
    );
};

export default Signup;
