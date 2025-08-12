import scheduleImage from "../../images/illustration-schedule-posts.webp";
import {uiComponents} from "../../data/ui/uiComponents.ts";
import {useEffect, useRef} from "react";
//@ts-ignore
import ScrollReveal from 'scrollreveal';

interface ScReveal {
    delay?: number | undefined;
    origin?: string | undefined;
}

const {SubTitle, Paragraph} = uiComponents;

const Schedule = ({delay = 500, origin = 'top'}: ScReveal) => {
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
        <div className="main__schedule" ref={ref}>

            <div className="schedule__header">

                <SubTitle sx={{marginTop: '0', marginLeft: '0'}} className="header__title--schedule">
                    Schedule to social media.
                </SubTitle>

            </div>

            <div className="schedule__content">

                <img src={scheduleImage} alt="" className="content__image--schedule"/>

            </div>

            <div className="schedule__footer">

                <Paragraph className="footer__title--schedule">
                    Optimize post timings to publish content at the perfect time for your audience.
                </Paragraph>

            </div>

        </div>
    )
}

export default Schedule