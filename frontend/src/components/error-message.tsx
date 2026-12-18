interface ErrorMessageProps {
    isError: boolean;
    message: string;
}
export const ErrorMessage = ({isError, message}: ErrorMessageProps) => 
    isError && <p 
        id="login-error" 
        className="rounded-lg bg-[#fcebf1] px-3 py-2 text-sm font-bold text-[#813d59]"
    >
        {message}
    </p>
