import followersImage from "../../images/illustration-grow-followers.webp";
import {uiComponents} from "../../data/ui/uiComponents.ts";
import {useEffect, useRef} from "react";
//@ts-ignore
import ScrollReveal from 'scrollreveal';

interface ScReveal {
    delay?: number | undefined;
    origin?: string | undefined;
}

const {WhiteTitle} = uiComponents;

const Followers = ({delay = 500, origin = 'top'}: ScReveal) => {
    const ref = useRef(null);

    useEffect(() => {
        const sr = ScrollReveal({
            reset: true,
            distance: '350px'
        })

        sr.reveal(ref.current, {
            duration: 1500,
            origin: origin,
            delay: delay
        })
    }, [])

    return (
        <div className="main__followers" ref={ref}>

            <div className="followers__header">

                <img src={followersImage} alt="" className="header__image--followers"/>

            </div>

            <div className="followers__footer">

                <WhiteTitle className="footer__title--followers">
                    Grow followers with non-stop content.
                </WhiteTitle>

            </div>

        </div>
    )
}

export default Followers;