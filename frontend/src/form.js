import{Box,Checkbox,Container,FormControlLabel,FormLabel,InputLabel,MenuItem,RadioGroup,Select,TextField,FormControl,Radio,Button,Typography,Link,}from "@mui/material";
function Form(){
    return(
        <>
        <Container
        maxWidth="xs"
        style={{
            backgroundColor:"orange",
            minHeight:"100vh",
            display:"flex",
            alignItems:"center",
            justifyContent:"center",
            padding:"20px",
        }}
        >
            <Box
            sx={{
                display:"flex",
                flexDirection:"column",
                alignItems:"center",
                width:"100%",
                maxWidth:"360px",
                backgroundColor:"orange",
                padding:"20px",
                borderRadius:"8px",
                gap:"20px",
            }}
            >
                <h2 style={{margin:0}}>FORM</h2>
                <TextField variant="outlined" label="Name" fullWidth/>
                <TextField variant="outlined" label="Email Address" fullWidth/>
                <Box sx={{display:"flex", gap:"10px",width:"100%"}}>
                <FormControlLabel control={<Checkbox/>} label="MCA"/>
                <FormControlLabel control={<Checkbox/>} label="MBA"/>
                <FormControlLabel control={<Checkbox/>} label="MSC"/>
                </Box>
                <FormControl fullWidth>
                    <InputLabel>State</InputLabel>
                    <Select label="State" defaultValue="">
                        <MenuItem value={"karnataka"}>Karnataka</MenuItem>
                        <MenuItem value={"kerala"}>Kerala</MenuItem>
                        <MenuItem value={"tamilnadu"}>TamilNadu</MenuItem>
                    </Select>
                </FormControl>
                <Box sx={{display:"flex",flexDirection:"column",width:"100%"}}>
                    <FormLabel>Gender</FormLabel>
                    <RadioGroup
                    defaultValue="female"
                    sx={{display:"flex",flexDirection:"column"}}
                    >
                    <FormControlLabel
                    value="female"
                    control={<Radio/>}
                    label="Female"
                    />
                    <FormControlLabel value="male" control={<Radio/>}label="Male"/>
                    <FormControlLabel
                    value="other"
                    control={<Radio/>}
                    label="Other"
                    />
                    </RadioGroup>
                </Box>
                <Button
                variant="contained"
                fullWidth
                sx={{
                    backgroundColor:"#1976d2",
                    "&:hover":{backgroundColor:"#1565c0"},
                }}
                >
                    SUBMIT
                </Button>
                <Box mt={2}textAlign="center">
                <Typography variant="body2">
                    Already Registered?{''}
                    <Link href="" underline="hover">
                    Click Here
                    </Link>
                    </Typography>
                    </Box>
                    </Box>
             </Container>
             </>
    );
}
export default Form;