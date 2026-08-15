import React from "react";
import cont from "../../assets/contact.png";
import "./Contact.css";

function Contact() {
    return (
        <div id="contact">
            <div className="leftContact">
                <img src={cont} alt="Contact" />
            </div>

            <div className="rightContact">
                <form
                    action="https://formspree.io/f/maewdyqq"
                    method="POST"
                >
                    <input
                        name="name"
                        type="text"
                        placeholder="Name"
                        required
                    />

                    <input
                        name="email"
                        type="email"
                        placeholder="Email"
                        required
                    />

                    <textarea
                        name="message"
                        id="text"
                        placeholder="Message Me"
                        required
                    ></textarea>

                    <input
                        type="submit"
                        id="btn"
                        value="Submit"
                    />
                </form>
            </div>
        </div>
    );
}

export default Contact;