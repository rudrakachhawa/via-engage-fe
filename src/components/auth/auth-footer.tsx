import Link from "next/link";

export function AuthFooter() {
    return (
        <footer className="mt-12 flex items-center gap-4 border-t border-border pt-6 text-sm text-muted-foreground">
            <Link
                href="/privacy-policy"
                className="underline-offset-4 transition-colors hover:text-foreground hover:underline"
            >
                Privacy policy
            </Link>
            <a
                href="mailto:support@ezzzdm.org"
                className="underline-offset-4 transition-colors hover:text-foreground hover:underline"
            >
                Need help?
            </a>
        </footer>
    );
}
