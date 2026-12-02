Pick up the next open feedback ticket and implement it.
1. Use get_feedback_tickets with status "NEW" to find open tickets
2. Take the highest priority one
3. Use update_feedback to set status to "IN_PROGRESS"
4. Read the sprint context for implementation context
5. Implement the fix
6. Commit the changes
7. Use update_feedback to set status to "IN_REVIEW" with the commit hash
