import imageSocialNetworks from "../../images/illustration-multiple-platforms.webp";
import {uiComponents} from "../../data/ui/uiComponents.ts";
import {useEffect, useRef} from "react";
//@ts-ignore
import ScrollReveal from 'scrollreveal';

interface ScReveal {
    delay?: number | undefined;
    origin?: string | undefined;
}

const {SubTitle} = uiComponents

const Manage = ({delay = 500, origin = 'top'}: ScReveal) => {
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
        <div className="main__manage" ref={ref}>

            <div className="manage__header">

                <img src={imageSocialNetworks} alt="" className="header__image--manage"/>

            </div>

            <div className="manage__content">

                <SubTitle className="content__title--manage">Manage multiple accounts and platforms.</SubTitle>

            </div>

        </div>
    )
}

export default Manage