

export default function VideoBg() {
    return(
        <>
            <div className="fixed inset-0 -z-20">
                <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover"
                >
                    <source src="https://res.cloudinary.com/drb4cw6ln/video/upload/v1772579615/Untitled_design_2_ofkdsy.mp4" type="video/mp4" />
                </video>
            </div>
        </>
    )
}