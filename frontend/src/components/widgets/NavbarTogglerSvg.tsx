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