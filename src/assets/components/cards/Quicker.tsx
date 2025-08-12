import quickerImage from "../../images/illustration-create-post.webp";
import {uiComponents} from "../../data/ui/uiComponents.ts";
import {useEffect, useRef} from "react";
//@ts-ignore
import ScrollReveal from 'scrollreveal';

interface ScReveal {
    delay?: number | undefined;
    origin?: string | undefined;
}

const {BlackTitle} = uiComponents

const Quicker = ({delay = 500, origin = 'top'}: ScReveal) => {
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
        <div className="main__quicker" ref={ref}>

            <div className="quicker__header">

                <BlackTitle className="header__title--quicker">
                    Create and schedule content
                    <span className="quicker--purple">
                        quicker.
                    </span>
                </BlackTitle>

            </div>

            <div className="quicker__footer">

                <img src={quickerImage} alt="" className="footer__image--quicker"/>

            </div>

        </div>
    )
}

export default Quicker;