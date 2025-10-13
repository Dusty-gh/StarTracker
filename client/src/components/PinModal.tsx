import { useState } from "react";
import * as React from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Lock, AlertCircle } from "lucide-react";

interface PinModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess: (pin: string) => void;
  errorMessage?: string | null;
}

export default function PinModal({ open, onOpenChange, onSuccess, errorMessage }: PinModalProps) {
  const [pin, setPin] = useState("");
  const [error, setError] = useState(false);

  // Reset error state when modal opens
  React.useEffect(() => {
    if (open) {
      setPin("");
      setError(false);
    }
  }, [open]);

  const handleNumberClick = (num: string) => {
    if (pin.length < 4) {
      const newPin = pin + num;
      setPin(newPin);
      
      if (newPin.length === 4) {
        setTimeout(() => {
          setPin("");
          setError(false);
          onSuccess(newPin);
          onOpenChange(false);
        }, 100);
      }
    }
  };

  const handleClear = () => {
    setPin("");
    setError(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md" data-testid="modal-pin">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-xl font-heading">
            <Lock className="w-5 h-5" />
            Parent Access
          </DialogTitle>
          <DialogDescription>
            Enter the 4-digit PIN to add a star
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-6 py-4">
          {errorMessage && (
            <div className="flex items-center gap-2 p-3 rounded-lg bg-destructive/10 text-destructive">
              <AlertCircle className="w-5 h-5" />
              <p className="text-sm font-medium">{errorMessage}</p>
            </div>
          )}
          
          <div className={`flex justify-center gap-2 transition-all ${error ? 'animate-pulse' : ''}`}>
            {[0, 1, 2, 3].map((i) => (
              <div
                key={i}
                className={`w-12 h-12 rounded-lg border-2 flex items-center justify-center text-2xl font-bold ${
                  i < pin.length
                    ? error
                      ? 'bg-destructive border-destructive text-destructive-foreground'
                      : 'bg-primary border-primary text-primary-foreground'
                    : 'bg-card border-border'
                }`}
                data-testid={`pin-dot-${i}`}
              >
                {i < pin.length ? '•' : ''}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-3 gap-3">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
              <Button
                key={num}
                variant="outline"
                size="lg"
                onClick={() => handleNumberClick(num.toString())}
                className="h-14 text-xl font-bold"
                data-testid={`button-pin-${num}`}
              >
                {num}
              </Button>
            ))}
            <Button
              variant="outline"
              size="lg"
              onClick={handleClear}
              className="h-14 text-base"
              data-testid="button-pin-clear"
            >
              Clear
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={() => handleNumberClick("0")}
              className="h-14 text-xl font-bold"
              data-testid="button-pin-0"
            >
              0
            </Button>
            <div></div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
