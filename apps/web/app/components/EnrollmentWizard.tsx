"use client";
import React, { useState } from 'react';
import { Button, Card, Progress } from '@gravity-ui/uikit';
import FaceScanner from './FaceScanner';
import { useUser } from '@clerk/nextjs';

const EnrollmentWizard = () => {
    const { user } = useUser();
    const [step, setStep] = useState(1);
    const [images, setImages] = useState<string[]>([]);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleCapture = (img: string) => {
        // In a real app, we might capture 3 angles. For now, 1 is enough for the prototype.
        setImages([img]);
        setStep(2);
    };

    const handleSubmit = async () => {
        setIsSubmitting(true);
        // Simulate API call to FastAPI backend
        try {
            // Mock delay
            await new Promise(r => setTimeout(r, 2000));

            // Here we would POST to /api/enroll-face -> proxies to FastAPI
            console.log("Submitting face enrollment for user", user?.id);

            setStep(3); // Success state
        } catch (e) {
            console.error(e);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="max-w-2xl mx-auto p-6">
            <div className="mb-8 text-center">
                <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary mb-2">
                    Secure Face Enrollment
                </h1>
                <p className="text-gray-400">Complete the setup to enable Smart Presence</p>
            </div>

            {/* Progress Bar */}
            <div className="mb-8">
                <div className="flex justify-between mb-2 text-xs text-primary font-mono uppercase">
                    <span>Scan</span>
                    <span>Review</span>
                    <span>Finish</span>
                </div>
                <Progress value={step === 1 ? 33 : step === 2 ? 66 : 100} theme="info" size="s" />
            </div>

            <div className="glass-panel p-6 rounded-2xl shadow-neon-cyan transition-all duration-500">
                {step === 1 && (
                    <div className="space-y-6">
                        <div className="bg-primary/10 border border-primary/20 p-4 rounded-lg text-sm text-primary">
                            <span className="font-bold">INSTRUCTIONS:</span> Ensure you are in a well-lit area. Remove glasses/masks. Look directly at the camera.
                        </div>
                        <FaceScanner onCapture={handleCapture} />
                    </div>
                )}

                {step === 2 && (
                    <div className="text-center space-y-6">
                        <h3 className="text-xl font-semibold text-white">Review Capture</h3>
                        <div className="relative w-64 h-64 mx-auto rounded-full overflow-hidden border-4 border-primary shadow-neon-cyan">
                            <img src={images[0]} alt="Review" className="w-full h-full object-cover" />
                        </div>
                        <div className="flex justify-center gap-4">
                            <Button view="outlined" size="l" onClick={() => setStep(1)}>
                                Retake
                            </Button>
                            <Button view="action" size="l" loading={isSubmitting} onClick={handleSubmit} className="!bg-primary !text-black hover:!bg-white">
                                Confirm Enrollment
                            </Button>
                        </div>
                    </div>
                )}

                {step === 3 && (
                    <div className="text-center py-12 space-y-6">
                        <div className="w-24 h-24 mx-auto bg-success/20 rounded-full flex items-center justify-center border-2 border-success shadow-[0_0_30px_rgba(0,255,157,0.3)]">
                            <svg className="w-12 h-12 text-success" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                        </div>
                        <h2 className="text-2xl font-bold text-white">Enrollment Complete!</h2>
                        <p className="text-gray-400">You can now use Smart Presence for all your classes.</p>
                        <Button view="normal" size="l" href="/student/dashboard">Go to Dashboard</Button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default EnrollmentWizard;
