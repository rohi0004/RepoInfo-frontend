import { Button } from "@/components/ui/Button";
import { GithubIcon } from "@/components/common/icons/GithubIcon";
import { GoogleIcon } from "@/components/common/icons/GoogleIcon";
import type { OAuthProvider } from "@/types";

interface SocialAuthButtonsProps {
  onSelect: (provider: OAuthProvider) => void;
  isLoading?: boolean;
}

export function SocialAuthButtons({ onSelect, isLoading }: SocialAuthButtonsProps) {
  return (
    <div className="grid grid-cols-2 gap-3">
      <Button
        type="button"
        variant="outline"
        onClick={() => onSelect("github")}
        disabled={isLoading}
        leftIcon={<GithubIcon className="h-4 w-4" />}
      >
        GitHub
      </Button>
      <Button
        type="button"
        variant="outline"
        onClick={() => onSelect("google")}
        disabled={isLoading}
        leftIcon={<GoogleIcon className="h-4 w-4" />}
      >
        Google
      </Button>
    </div>
  );
}
