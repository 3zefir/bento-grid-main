import audienceImage from "../../images/illustration-audience-growth.webp";
import {uiComponents} from "../../data/ui/uiComponents.ts";
import {useEffect, useRef} from "react";
//@ts-ignore
import ScrollReveal from 'scrollreveal';

interface ScReveal {
    delay?: number | undefined;
    origin?: string | undefined;
}

const {Title, Paragraph} = uiComponents;

const Audience = ({delay = 500, origin = 'top'}: ScReveal) => {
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
        <div className="main__audience" ref={ref}>

            <div className="audience__header">

                <Title sx={{color: 'black', fontWeight: '500'}} className="header__title--audience">
                    {'>'}56%
                </Title>
                <Paragraph className="header__subtitle--audience">
                    faster audience growth
                </Paragraph>

            </div>

            <div className="audience__footer">

                <img src={audienceImage} alt="" className="footer__image--audience"/>

            </div>

        </div>
    )
}

export default Audience;