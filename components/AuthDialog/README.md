# AuthDialog, AuthFlow, OtpInput

Figma: `Popup` → **Type=Login**, which nests `.Login` (`12298:67106`) with three steps: Selection · Login · OTP Verify.

**Use this whenever a screen needs the user to log in first or verify their email or phone number** (registering for an opportunity, applying, saving, posting a job). Don't design a new login popup.

## AuthFlow: the whole thing, ready to drop in

```jsx
<AuthFlow startAt="login" onClose={close} onDone={({ role, code, provider }) => …} />
```
- `startAt`: `"select"` to ask Candidate or Employer first, or `"login"` (default) to go straight to login (role is picked with the tabs).
- `channel`: `"email"` (default) or `"phone"`.
- The flow is login → OTP → `onDone`. "Change Email" goes back. In mockups, any 6 digits "verify" after a short spinner.

## AuthDialog: one step, controlled

`step`: `"select"` · `"login"` · `"otp"`. 550 wide, padding 40, gap 32, radius 20 with a 1px `alpha-dark-100` border, same backdrop as other dialogs (`alpha-dark-800`). One ✕ at the top right (40px tertiary icon Button with `cut-cross-close`).

| Step | Contents |
|---|---|
| `select` | Centered title "Identify Your Account Type" (32 Bold) + subtitle, two role cards (r16, `alpha-dark-100` border, 72px white icon circle, soft `yellow-200` / `blue-100` glow, title 18 SemiBold, arrow). `onSelectRole(role)`. |
| `login` | Left title "Login or Signup on Unstop", Candidate/Employer `Tabs` (Frame), Google · LinkedIn · Microsoft secondary Buttons, "Or Continue with Email" divider, Email Id field (required), primary Button "Continue with OTP", text Button "Login with Password", terms line with blue links. `onSocial(provider)`, `onContinue(email, role)`, `onPasswordLogin`. |
| `otp` | 64px `blue-100` badge with `mark-email-read` (or a phone icon), centered "Verify Your Email" / "Verify Your Phone Number", masked `destination` in bold, text Button "Change Email"/"Change Number", `OtpInput`, "Didn't receive the OTP yet?" with a red `Resend in N sec` timer that turns into a "Resend OTP" text Button. `otpState`: `verifying` (spinner + "Verifying...") · `error` · `success`. `onVerify(code)`, `onResend`. |

Override copy with `title`, `subtitle`, `continueLabel`, `fieldLabel`, `placeholder`. Hide parts with `roleTabs={false}`, `socials={["google"]}`, `onPasswordLogin={false}`.

## OtpInput

6 boxes (72×60, r12, `stroke-primary`; focused box 1.5px `stroke-blue`), digits 34 SemiBold. Typing advances, Backspace goes back, pasting fills all, and `autocomplete="one-time-code"` lets phones fill the code automatically. `onComplete(code)` fires on the last digit. `state`: `error` (red borders), `success` (green), `verifying` (disabled).

## Notes
- All colours are exact palette tokens: `grey-1100`, `grey-800`, `grey-50`, `grey-200`, `grey-500`, `blue-700`, `blue-100`, `yellow-200`, `yellow-900`, `red-700`.
- New icons: `mark-email-read` (custom), and `microsoft` and `linkedin-square` (social, brand colours).
- Social buttons are the secondary Large rounded `Button` with a left icon, in Figma and code. Logos keep their brand colours: `google-2`, `linkedin-square`, `microsoft` (Figma: Icons → Social).
- Every step has one ✕ at the top right (40px tertiary Icon button), the OTP step included.
- The Candidate/Employer switch is `Tabs` (Frame, 40px, full width) in code and the Tab component in Figma. The OTP boxes are built from tokens.
