const sizes: { [key: number]: string } = {
    1: "h1",
    2: "h2",
    3: "h3",
    4: "h4",
    5: "h5",
    6: "h6",
}

export default function NavbarTogglerSvg({
    fill = "black",
    stroke = "black",
}:
{
    fill?: string,
    stroke?: string
}
) {
    return (
        <svg className="svg-icon svg-icon-navbar-toggler" xmlns="http://www.w3.org/2000/svg" viewBox="10 10 512 512" fill={fill} stroke={stroke}>
            <path id="l1"></path>
            <path id="l2"></path>
            <path id="l3"></path>
        </svg>
    )
}