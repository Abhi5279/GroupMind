import nodemailer from "nodemailer";

export const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: 'jayakrishnavamsinamburu143@gmail.com',
    pass: 'jlbd xwvw uacc bslf',
  },
});