// import { gql,DocumentNode } from "@apollo/client"

export const GET_SETTINGS_QUERY =`
query GetSettings {
  getSettings {
    message
    settings {
      cancellation_time {
        hours
        minutes
      }
      default_admin_token
      reschedule_time {
        hours
        minutes
      }
      session_amount
    }
    success
  }
}`


export const ADMIN_SETTINGS_MUTATION = `
mutation AdminUpdateSettings($input: SettingsDto!) {
  adminUpdateSettings(input: $input) {
    message
    success
    settings {
      cancellation_time {
        hours
        minutes
      }
      default_admin_token
      reschedule_time {
        hours
        minutes
      }
      session_amount
    }
  }
}
`;