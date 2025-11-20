import React from "react";

export default function Footer() {
    return (
       <footer style={styles.footer}>
        <p>@ {new Date().getFullYear()}TastyBites. All rights reserved.</p>
       </footer>
    ); 
}

const styles = {
    footer: {
        backgroundColor: "#333",
        color: "white",
        textAlign: "center",
        padding: "15px 0",
        marginTop: "40px",
    }
};