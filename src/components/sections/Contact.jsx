import { useState } from "react";
import styled from "styled-components";
import emailjs from "@emailjs/browser";
import { Bio } from "../../data/constants";
import SectionHeader from "../SectionHeader";

const Container = styled.section`
  display: flex;
  justify-content: center;
  padding: 80px 24px 60px;
  scroll-margin-top: 40px;

  @media (max-width: 768px) {
    padding: 60px 16px;
  }
`;

const Wrapper = styled.div`
  width: 100%;
  max-width: 1120px;
`;

const Columns = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr);
  gap: 64px;

  @media (max-width: 860px) {
    grid-template-columns: minmax(0, 1fr);
    gap: 44px;
  }
`;

const Form = styled.form`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 20px;

  @media (max-width: 560px) {
    grid-template-columns: minmax(0, 1fr);
  }
`;

const Field = styled.label`
  display: flex;
  flex-direction: column;
  gap: 8px;
  grid-column: ${({ $wide }) => ($wide ? "1 / -1" : "auto")};
  font-size: 14px;
  font-weight: 500;
  color: ${({ theme }) => theme.text_primary};

  input,
  textarea {
    width: 100%;
    padding: 13px 14px;
    border: 1px solid ${({ $invalid }) => ($invalid ? "#ff8a8a" : "rgba(255, 255, 255, 0.18)")};
    border-radius: 10px;
    background: ${({ theme }) => theme.card};
    color: ${({ theme }) => theme.text_primary};
    font-size: 16px;
    resize: vertical;
  }

  input:focus,
  textarea:focus {
    outline: 2px solid ${({ theme }) => theme.primary};
    outline-offset: 1px;
  }
`;

const FieldError = styled.span`
  font-size: 13px;
  color: #ff8a8a;
`;

const Trap = styled.input`
  position: absolute;
  left: -9999px;
`;

const Send = styled.button`
  justify-self: start;
  padding: 14px 30px;
  border: 0;
  border-radius: 10px;
  background: ${({ theme }) => theme.primary};
  color: #fff;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;

  &:disabled {
    opacity: 0.6;
    cursor: default;
  }
`;

const Status = styled.p`
  grid-column: 1 / -1;
  font-size: 15px;
  line-height: 1.6;
  color: ${({ $error }) => ($error ? "#ff8a8a" : "#5fdc92")};

  &:empty {
    display: none;
  }

  a {
    color: inherit;
  }
`;

const Direct = styled.dl`
  dt {
    font-size: 14px;
    color: ${({ theme }) => theme.text_secondary};
  }

  dd {
    margin: 2px 0 22px;
    font-size: 17px;
    font-weight: 500;
    color: ${({ theme }) => theme.text_primary};
    overflow-wrap: anywhere;
  }

  a {
    color: inherit;
    text-underline-offset: 4px;
  }

  a:hover {
    color: ${({ theme }) => theme.accent};
  }
`;

const EMPTY = { name: "", email: "", message: "" };

const validate = ({ name, email, message }) => {
  const errors = {};
  if (!name.trim()) errors.name = "Please add your name.";
  if (!/^\S+@\S+\.\S+$/.test(email.trim())) errors.email = "Please add an email I can reply to.";
  if (!message.trim()) errors.message = "Please tell me what you need.";
  return errors;
};

const Contact = () => {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [state, setState] = useState("idle"); // idle | sending | sent | failed

  const field = (name) => ({
    name,
    value: values[name],
    "aria-invalid": Boolean(errors[name]),
    onChange: (e) => {
      setValues({ ...values, [name]: e.target.value });
      setErrors({ ...errors, [name]: undefined });
    },
  });

  const subject = `Portfolio message from ${values.name.trim()}`;
  const mailto = `mailto:${Bio.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(values.message)}`;

  const submit = async (e) => {
    e.preventDefault();
    if (state === "sending") return;
    const found = validate(values);
    setErrors(found);
    const firstInvalid = Object.keys(found)[0];
    if (firstInvalid) {
      e.currentTarget.elements[firstInvalid].focus();
      return;
    }
    // Hidden from people; only bots fill it in.
    if (e.currentTarget.elements.website.value) return;

    setState("sending");
    try {
      await emailjs.send(
        process.env.REACT_APP_EMAILJS_SERVICE_ID,
        process.env.REACT_APP_EMAILJS_TEMPLATE_ID,
        {
          from_name: values.name.trim(),
          from_email: values.email.trim(),
          reply_to: values.email.trim(),
          subject,
          message: values.message.trim(),
        },
        { publicKey: process.env.REACT_APP_EMAILJS_PUBLIC_KEY }
      );
      setValues(EMPTY);
      setState("sent");
    } catch {
      setState("failed");
    }
  };

  return (
    <Container id="Contact">
      <Wrapper>
        <SectionHeader title="Tell me what you need built">
          A new system, an AI agent, or an existing product that needs a strong
          engineer. Your message goes straight to my inbox.
        </SectionHeader>
        <Columns>
          <Form onSubmit={submit} noValidate>
            <Field $invalid={errors.name}>
              Name
              <input type="text" autoComplete="name" {...field("name")} />
              {errors.name && <FieldError>{errors.name}</FieldError>}
            </Field>
            <Field $invalid={errors.email}>
              Email
              <input type="email" autoComplete="email" {...field("email")} />
              {errors.email && <FieldError>{errors.email}</FieldError>}
            </Field>
            <Field $wide $invalid={errors.message}>
              Message
              <textarea rows={6} {...field("message")} />
              {errors.message && <FieldError>{errors.message}</FieldError>}
            </Field>
            <Trap name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
            <Send type="submit" disabled={state === "sending"}>
              {state === "sending" ? "Sending…" : "Send message"}
            </Send>
            <Status role="status" $error={state === "failed"}>
              {state === "sent" && "Message sent. I will reply by email."}
              {state === "failed" && (
                <>
                  Your message did not send. <a href={mailto}>Send it from your email app</a> instead.
                </>
              )}
            </Status>
          </Form>

          <Direct>
            <dt>Email</dt>
            <dd>
              <a href={`mailto:${Bio.email}`}>{Bio.email}</a>
            </dd>
            <dt>WhatsApp</dt>
            <dd>
              <a
                href={`https://wa.me/${Bio.phone.slice(1)}?text=${encodeURIComponent(
                  "Hi Trevor! I visited your portfolio and would like to connect with you."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Chat with me
              </a>
            </dd>
            <dt>Phone</dt>
            <dd>
              <a href={`tel:${Bio.phone}`}>+256 704 967 769</a>
            </dd>
            <dt>Based in</dt>
            <dd>{Bio.location}</dd>
          </Direct>
        </Columns>
      </Wrapper>
    </Container>
  );
};

export default Contact;
