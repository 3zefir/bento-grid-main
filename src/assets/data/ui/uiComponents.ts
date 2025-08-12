import {styled} from "@mui/material";
import Typography from "@mui/material/Typography";

export const uiComponents = {
    Title: styled(Typography)({
        fontSize: '2.95rem',
        color: 'white',
        lineHeight: '42px',
        fontFamily: 'DM Sans',

        '@media screen and (min-width: 375px)': {
            fontSize: '3.9rem',
            letterSpacing: '1px',
            lineHeight: '52px',
        }
    }),
    FooterTitle: styled(Typography)({
        fontFamily: 'DM Sans',
        color: 'white',
        fontSize: '1.1rem',
        '@media screen and (min-width: 375px)': {

        }
    }),
    SubTitle: styled(Typography)({
        fontFamily: 'DM Sans',
        fontSize: '1.45rem',
        lineHeight: '25px',
        fontWeight: '590',
        letterSpacing: '-.3px',
        '@media screen and (min-width: 375px)': {
            fontSize: '1.81rem',
            lineHeight: '28px',
        }
    }),
    Paragraph: styled(Typography)({
        fontFamily: 'DM Sans',
        fontSize: '1.1rem',
        fontWeight: '500',
        lineHeight: '21px',
        '@media screen and (min-width: 375px)': {

        }
    }),
    WhiteTitle: styled(Typography)({
        fontFamily: 'DM Sans',
        fontSize: '1.85rem',
        color: 'white',
        lineHeight: '28px',
        '@media screen and (min-width: 375px)': {
            fontSize: '2.5rem',
            lineHeight: '37px',
        }
    }),
    BlackTitle: styled(Typography)({
        fontFamily: 'DM Sans',
        fontSize: '1.9rem',
        lineHeight: '27px',
        fontWeight: '550',
        letterSpacing: '-.7px',

        '@media screen and (min-width: 375px)': {
            fontSize: '2.25rem',
            lineHeight: '35.9px',
            letterSpacing: '-.9px'
        }
    }),
}