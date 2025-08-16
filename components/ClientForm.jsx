"use client";

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { clientOnboardingSchema } from '../lib/schema';

const servicesOptions = ["UI/UX", "Branding", "Web Dev", "Mobile App"];

const ClientForm = () => {
    const [status, setStatus] = useState(null);
    const [submittedData, setSubmittedData] = useState(null);

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
        reset,
    } = useForm({
        resolver: zodResolver(clientOnboardingSchema),
        defaultValues: {
            services: [],
            acceptTerms: false,
        },
    });

    const onSubmit = async (data) => {
        setStatus(null);
        setSubmittedData(null);

        const apiEndpoint = process.env.NEXT_PUBLIC_ONBOARD_URL;
        if (!apiEndpoint) {
            setStatus({ type: 'error', message: 'API endpoint is not configured.' });
            return;
        }

        try {
            const response = await fetch(apiEndpoint, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data),
            });

            if (response.ok) {
                setStatus({ type: 'success', message: 'Your details have been submitted successfully!' });
                setSubmittedData(data);
                reset();
            } else {
                const errorData = await response.json();
                setStatus({ type: 'error', message: `Submission failed: ${errorData.message || 'Please try again.'}` });
            }
        } catch (error) {
            setStatus({ type: 'error', message: 'A network error occurred. Please try again later.' });
        }
    };

    return (
        <div className="form-container">
            <h1>Client Onboarding Form</h1>

            {status?.type === 'error' && (
                <div className="notification notification-error">{status.message}</div>
            )}

            {status?.type === 'success' && submittedData && (
                <div className="notification notification-success">
                    <h3>{status.message}</h3>
                    <p>Here is a summary of the data you submitted:</p>
                    <pre>{JSON.stringify(submittedData, null, 2)}</pre>
                </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} noValidate>
                {/* Full Name Input */}
                <div className="form-group">
                    <label htmlFor="fullName">Full Name</label>
                    <input
                        id="fullName"
                        type="text"
                        {...register('fullName')}
                        autoComplete="name"
                    />
                    {errors.fullName && <span className="error-message">{errors.fullName.message}</span>}
                </div>

                {/* Email Input */}
                <div className="form-group">
                    <label htmlFor="email">Email Address</label>
                    <input
                        id="email"
                        type="email"
                        {...register('email')}
                        autoComplete="email"
                    />
                    {errors.email && <span className="error-message">{errors.email.message}</span>}
                </div>

                {/* Company Name Input */}
                <div className="form-group">
                    <label htmlFor="companyName">Company Name</label>
                    <input
                        id="companyName"
                        type="text"
                        {...register('companyName')}
                        autoComplete="organization"
                    />
                    {errors.companyName && <span className="error-message">{errors.companyName.message}</span>}
                </div>

                {/* Services Checkboxes */}
                <div className="form-group">
                    <label>Services Interested In</label>
                    <div className="checkbox-group">
                        {servicesOptions.map((service) => (
                            <div key={service} className="checkbox-item">
                                <input
                                    type="checkbox"
                                    id={`service-${service}`}
                                    value={service}
                                    {...register('services')}
                                />
                                <label htmlFor={`service-${service}`}>{service}</label>
                            </div>
                        ))}
                    </div>
                    {errors.services && <span className="error-message">{errors.services.message}</span>}
                </div>

                {/* Budget Input */}
                <div className="form-group">
                    <label htmlFor="budgetUsd">Budget (USD) (Optional)</label>
                    <input
                        id="budgetUsd"
                        type="number"
                        {...register('budgetUsd', { valueAsNumber: true })}
                    />
                    {errors.budgetUsd && <span className="error-message">{errors.budgetUsd.message}</span>}
                </div>

                {/* Project Start Date Input */}
                <div className="form-group">
                    <label htmlFor="projectStartDate">Project Start Date</label>
                    <input
                        id="projectStartDate"
                        type="date"
                        {...register('projectStartDate', { valueAsDate: true })}
                    />
                    {errors.projectStartDate && <span className="error-message">{errors.projectStartDate.message}</span>}
                </div>

                {/* Accept Terms Checkbox */}
                <div className="form-group">
                    <div className="form-group-checkbox">
                        <input
                            type="checkbox"
                            id="acceptTerms"
                            {...register('acceptTerms')}
                        />
                        <label htmlFor="acceptTerms">I accept the terms and conditions</label>
                    </div>
                    {errors.acceptTerms && (
                        <span className="error-message">{errors.acceptTerms.message}</span>
                    )}
                </div>

                <button type="submit" disabled={isSubmitting}>
                    {isSubmitting ? 'Submitting...' : 'Submit'}
                </button>
            </form>
        </div>
    );
};

export default ClientForm;