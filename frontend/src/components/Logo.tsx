interface LogoProp {
    size?: number;
}

export default function Logo({ size = 14 }: LogoProp) {
    return (
        <div
            style={{
                width: `${size * 4}px`,
                height: `${size * 4}px`,
                borderRadius: `${size+4}px`,
                overflow: "hidden",
            }}
        >
            <img
                src="/logo.png"
                alt="Logo"
                className="w-full h-full object-contain scale-105"
            />
        </div>
    );
}