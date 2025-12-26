"use client";
import React, { useRef, useState, useCallback } from 'react';
import Webcam from 'react-webcam';
import { Button, Icon } from '@gravity-ui/uikit';
import { Camera, Refresh, Check } from '@gravity-ui/icons';

interface FaceScannerProps {
    onCapture: (imageSrc: string) => void;
    isScanning?: boolean;
    label?: string;
}

const FaceScanner: React.FC<FaceScannerProps> = ({ onCapture, isScanning = false, label = "Position your face in the grid" }) => {
    const webcamRef = useRef<Webcam>(null);
    const [imgSrc, setImgSrc] = useState<string | null>(null);

    const capture = useCallback(() => {
        if (webcamRef.current) {
            const imageSrc = webcamRef.current.getScreenshot();
            if (imageSrc) {
                setImgSrc(imageSrc);
                onCapture(imageSrc);
            }
        }
    }, [webcamRef, onCapture]);

    const retake = () => {
        setImgSrc(null);
    };

    return (
        <div className="relative w-full max-w-md mx-auto overflow-hidden rounded-2xl border-2 border-primary/30 shadow-neon-cyan bg-black">
            {/* Header Overlay */}
            <div className="absolute top-0 left-0 right-0 z-20 p-4 bg-gradient-to-b from-black/80 to-transparent">
                <h3 className="text-primary font-mono text-center neon-text-cyan text-sm uppercase tracking-widest">
                    {label}
                </h3>
            </div>

            {/* Main Camera View */}
            <div className="relative aspect-[4/3] bg-gray-900">
                {!imgSrc ? (
                    <>
                        <Webcam
                            audio={false}
                            ref={webcamRef}
                            screenshotFormat="image/jpeg"
                            className="w-full h-full object-cover opacity-90"
                            videoConstraints={{ facingMode: "user" }}
                        />

                        {/* HUD Overlay */}
                        <div className="absolute inset-0 z-10 pointer-events-none">
                            {/* Corner Brackets */}
                            <div className="absolute top-8 left-8 w-16 h-16 border-t-4 border-l-4 border-primary rounded-tl-lg"></div>
                            <div className="absolute top-8 right-8 w-16 h-16 border-t-4 border-r-4 border-primary rounded-tr-lg"></div>
                            <div className="absolute bottom-8 left-8 w-16 h-16 border-b-4 border-l-4 border-primary rounded-bl-lg"></div>
                            <div className="absolute bottom-8 right-8 w-16 h-16 border-b-4 border-r-4 border-primary rounded-br-lg"></div>

                            {/* Center Target */}
                            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-48 h-64 border border-primary/30 rounded-full"></div>

                            {/* Scan Line Animation */}
                            {isScanning && (
                                <div className="scan-line top-0"></div>
                            )}
                        </div>
                    </>
                ) : (
                    <img src={imgSrc} alt="Captured face" className="w-full h-full object-cover" />
                )}
            </div>

            {/* Controls */}
            <div className="absolute bottom-0 left-0 right-0 z-20 p-6 bg-gradient-to-t from-black via-black/90 to-transparent flex justify-center gap-4">
                {!imgSrc ? (
                    <Button
                        view="action"
                        size="xl"
                        onClick={capture}
                        className="!bg-primary/20 !text-primary border border-primary hover:!bg-primary hover:!text-black transition-all shadow-neon-cyan"
                    >
                        <Icon data={Camera} size={20} className="mr-2" />
                        SCAN FACE
                    </Button>
                ) : (
                    <Button
                        view="outlined"
                        size="l"
                        onClick={retake}
                        className="!text-secondary border-secondary hover:!bg-secondary/10"
                    >
                        <Icon data={Refresh} size={18} className="mr-2" />
                        RETAKE
                    </Button>
                )}
            </div>
        </div>
    );
};

export default FaceScanner;
