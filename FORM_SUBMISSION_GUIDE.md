# Form Submission Architecture Guide

This guide explains how project inquiry form submissions are structured, validated, and easily upgraded from a client-side `mailto:` gateway to a full backend API or email service (such as Resend, Nodemailer, or a Next.js Route Handler).

---

## 1. Architecture Overview (Dependency Inversion)

Instead of hardcoding `fetch()` or `mailto:` logic inside the React form component, the form depends on a single interface (`IContactSubmissionGateway`):

```ts
export interface ContactFormPayload {
  readonly fullName: string;
  readonly email: string;
  readonly serviceId: string;
  readonly message: string;
}

export interface ContactSubmissionResult {
  readonly ok: boolean;
  readonly referenceId: string;
  readonly summary: string;
  readonly mailtoHref: string;
}

export interface IContactSubmissionGateway {
  submitInquiry(payload: ContactFormPayload): Promise<ContactSubmissionResult>;
}
```

This lets you swap the submission transport in one place without touching any UI code.

---

## 2. Validation & Accessibility Rules

1. **Pure Validation (`validateInquiryPayload`)**:
   - `fullName`: required, at least 2 characters.
   - `email`: required, valid email format (`/^[^\s@]+@[^\s@]+\.[^\s@]+$/`).
   - `message`: required, at least 10 characters.
2. **Accessible Feedback**:
   - Use `noValidate` on `<form>` so custom validation messages render consistently.
   - Display errors inside `<p role="alert">` and success inside `<div role="status">` wrapped in an `aria-live="polite"` container.
   - Style invalid fields only after user interaction with `:user-invalid` in `app/globals.css`:
     ```css
     input:user-invalid,
     textarea:user-invalid,
     select:user-invalid {
       border-color: #f87171;
     }
     ```

---

## 3. Default Client-Side Gateway (`ClientInquiryGateway`)

Ideal when hosting a static site without a backend:
- Validates the payload.
- Generates a short reference ID (`HD-XXXXXX`).
- Builds a pre-filled `mailto:` link (`mailto:hexadevsolutions@gmail.com?subject=...&body=...`) so the user can launch their email client with one click.

---

## 4. Upgrading to a Backend API Route (`app/api/contact/route.ts`)

When you are ready to send emails directly from the server:

### Step A: Create `app/api/contact/route.ts`

```ts
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json();
  const { fullName, email, serviceId, message } = body;

  if (!fullName || !email || !message) {
    return NextResponse.json({ error: "Missing required fields." }, { status: 400 });
  }

  // Example: send email via Resend, Nodemailer, or save to database here
  const referenceId = `HD-${Date.now().toString(36).toUpperCase().slice(-6)}`;

  return NextResponse.json({
    ok: true,
    referenceId,
    summary: `Thank you, ${fullName}. Inquiry ${referenceId} has been received.`,
    mailtoHref: `mailto:hexadevsolutions@gmail.com`,
  });
}
```

### Step B: Swap the Gateway Implementation

```ts
export class ApiInquiryGateway implements IContactSubmissionGateway {
  async submitInquiry(payload: ContactFormPayload): Promise<ContactSubmissionResult> {
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.error || "Failed to submit inquiry.");
    }

    return res.json();
  }
}
```

Update `createContactGateway()` to return `new ApiInquiryGateway()`, and the form UI works with zero changes.
