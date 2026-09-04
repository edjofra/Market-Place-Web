import {  Checkbox, Box, FormControlLabel, Typography } from "@mui/material";
import { useState, type ReactNode } from "react";

type CheckboxOpcaoProps = {
  checked?: boolean;
  label: string;
};

export function CheckboxOpcao(
  {checked = false, label
}: CheckboxOpcaoProps
) { 
  return(
    /*      <FormControlLabel control={<Checkbox defaultChecked />} label="Label" />
 */
    <Box>
      <Checkbox defaultChecked={checked}/>       
      <Typography>
        {label}
      </Typography>
    </Box>
  );
}