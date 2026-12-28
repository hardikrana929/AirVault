import { useEffect } from "react";
import { FiX } from "react-icons/fi";

import Button from "./Button";

const Modal = ({
    isOpen,
    title,
    children,
    onClose,
    onConfirm,
    confirmLabel = "Confirm",
    cancelLabel = "Cancel",
}) => {

    // Close modal when Escape key is pressed
    useEffect(() => {
        if (!isOpen) return;

        const handleKeyDown = (event) => {
            if (event.key === "Escape") {
                onClose();
            }
        };

        document.addEventListener("keydown", handleKeyDown);

        return () => {
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    return (
        <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 px-4 py-6"
            onMouseDown={(event) => {
                if (event.target === event.currentTarget) {
                    onClose();
                }
            }}
        >
            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="modal-title"
                className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
            >

                {/* Modal Header */}
                <div className="mb-5 flex items-center justify-between">
                    <h2
                        id="modal-title"
                        className="text-xl font-bold text-slate-900"
                    >
                        {title}
                    </h2>

                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close modal"
                        className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                    >
                        <FiX size={22} />
                    </button>
                </div>

                {/* Modal Content */}
                <div className="text-sm leading-7 text-slate-600">
                    {children}
                </div>

                {/* Modal Actions */}
                <div className="mt-7 flex justify-end gap-3">
                    <Button
                        label={cancelLabel}
                        variant="secondary"
                        onClick={onClose}
                    />

                    {onConfirm && (
                        <Button
                            label={confirmLabel}
                            variant="primary"
                            onClick={onConfirm}
                        />
                    )}
                </div>

            </div>
        </div>
    );
};

export default Modal;