import {Box, Button } from "@mui/material";

type CategoryProps = {

    label?: string;
    active?: boolean;


}

export function CardCategory(
    {
        label='nome categoria', active=false
    }: CategoryProps
) {
    return (

    <Box >
        <Button sx = {{borderRadius: '100px'}}
            variant={active ? "contained" : "outlined"}
            color={active ? "error" : "primary"}
            disableElevation 
        >
        {label}
    </Button>
    </Box>
    )
}