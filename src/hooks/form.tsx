import { createFormHook } from "@tanstack/react-form";

import { fieldContext, formContext } from "./form-context";

// Register field and form components here as the project grows
export const { useAppForm, withForm, withFieldGroup } = createFormHook({
  fieldContext,
  formContext,
  fieldComponents: {},
  formComponents: {},
});
