import {uiComponents} from "../../data/ui/uiComponents.ts";
import {useEffect, useRef} from "react";
//@ts-ignore
import ScrollReveal from 'scrollreveal';

interface ScReveal {
    delay?: number | undefined;
    origin?: string | undefined;
}

const {SubTitle} = uiComponents;

const Posting = ({delay = 500, origin = 'top'}: ScReveal) => {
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
        <div className="main__posting" ref={ref}>

            <div className="posting__header">

                <SubTitle className="header__title--posting">
                    Maintain a consistent posting schedule.
                </SubTitle>

            </div>

        </div>
    )
}

export default Posting;