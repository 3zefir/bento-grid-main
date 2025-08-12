import starsImage from "../../images/illustration-five-stars.webp";
import {uiComponents} from "../../data/ui/uiComponents.ts";
import {useEffect, useRef} from "react";
//@ts-ignore
import ScrollReveal from 'scrollreveal';

interface ScReveal {
    delay?: number | undefined;
    origin?: string | undefined;
}

const {Title, FooterTitle} = uiComponents

const Media = ({delay = 500, origin = 'top'}: ScReveal) => {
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
        <div className="main__media" ref={ref}>

            <div className="media__header">

                <Title className="header__title--media">
                    Social Media
                    <Title className="title--italic">
                            <span className="title--yellow">
                                 10x
                            </span>
                        Faster
                    </Title>
                    with AI
                </Title>

            </div>

            <div className="media__content">

                <img src={starsImage} alt="" className="content__image--media"/>

            </div>

            <div className="media__footer">

                <FooterTitle className="footer__title--media">
                    Over 4,000 5-star reviews
                </FooterTitle>

            </div>

        </div>
    )
}


export default Media