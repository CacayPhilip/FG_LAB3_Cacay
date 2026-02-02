interface ButtonProps {
    label: string;
    onClick: () => void;
}
function Button({ label, onClick }: ButtonProps) {
    return (
        <button onClick={onClick} className="custom-button">
            {label}
        </button>
    );
}
export default Button;