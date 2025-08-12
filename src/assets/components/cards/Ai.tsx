import aiImage from "../../images/illustration-ai-content.webp";
import {uiComponents} from "../../data/ui/uiComponents.ts";
import {useEffect, useRef} from "react";
//@ts-ignore
import ScrollReveal from 'scrollreveal';

interface ScReveal {
    delay?: number | undefined;
    origin?: string | undefined;
}

const {BlackTitle} = uiComponents;

const Ai = ({delay = 500, origin = 'top'}: ScReveal) => {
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
        <div className="main__ai" ref={ref}>

            <div className="ai__header">

                <BlackTitle className="header__title--ai">
                    Write your content using AI.
                </BlackTitle>

            </div>

            <div className="ai__footer">

                <img src={aiImage} alt="" className="footer__image--ai"/>

            </div>

        </div>
    )
}

export default Ai;