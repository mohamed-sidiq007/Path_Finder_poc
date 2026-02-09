import { gql, DocumentNode } from "@apollo/client"


export const GET_ANALYTICS_QUERY : DocumentNode = gql `
query GetAnalytics {
  getAnalytics {
    sessionStatus {
      booked
      cancelled
      completed
      expired
      total
      upcoming
      waitingForApproval
    }
    userOverview {
      educators
      students
      total
    }
  }
}
`
