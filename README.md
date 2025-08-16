# Technical Assessment: Client Onboarding Form

This project is a client onboarding form built with Next.js (App Router), React Hook Form, and Zod for validation, as per the technical assessment requirements.

## Setup & Running Locally

1.  **Clone the repository:**
    ```bash
    git clone <your-repo-url>
    cd client-onboarding-form-simple
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Set up environment variables:**
    Create a file named `.env.local` in the root of the project and add the API endpoint URL:
    ```
    NEXT_PUBLIC_ONBOARD_URL=[https://example.com/api/onboard](https://example.com/api/onboard)
    ```

4.  **Run the development server:**
    ```bash
    npm run dev
    ```
    Open [http://localhost:3000](http://localhost:3000) to view the form.

## Technical Choices & Implementation

### Wiring React Hook Form (RHF) + Zod

-   **Schema Definition**: A Zod schema is defined in `lib/schema.ts`. This centralizes all validation rules (e.g., string lengths, email format, date constraints) as specified in the requirements.
-   **Resolver Integration**: The `@hookform/resolvers/zod` package is used to connect our Zod schema with React Hook Form. This is done by passing `zodResolver(clientOnboardingSchema)` to the `resolver` option in the `useForm` hook.

### Assumptions

-   The external API at `https://example.com/api/onboard` is CORS-configured to accept POST requests from the web client.
-   The budget field is handled as a number, but the native HTML input will return an empty string if left blank. The Zod schema was adjusted with `.or(z.literal(''))` to accommodate this, and the `valueAsNumber: true` option is used in RHF's `register` function to ensure it's converted correctly upon submission.