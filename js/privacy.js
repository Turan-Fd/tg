document.addEventListener("DOMContentLoaded", function () {
    function getParameter() {
        const params = new URLSearchParams(window.location.search);
        console.log(params);
        let mode = null;

        if (params.get("d") === "u") {
            mode = "user";
        }else{
            if (params.get("d") === "s") {
                mode = "seller"; 
            }else{
                location.replace("./extras/error.htm")
            }
        }
        if (mode === "user") {
            location.replace('layout/user/home.htm')
        }
    }
    getParameter();
});