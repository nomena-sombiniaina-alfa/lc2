interface MachineProp {
    size?: number;
}

export const MachineIcon = ({ size = 14 }: MachineProp) => {
    return (
        <div
            style={{
                width: `${size * 4}px`,
                height: `${size * 4}px`,
                borderRadius: `${size}px`,
                overflow: "hidden",
            }}
        >
            <img
                src="/machine.png"
                alt="Machine"
                className="w-full h-full object-contain scale-105"
            />
        </div>
    );
}