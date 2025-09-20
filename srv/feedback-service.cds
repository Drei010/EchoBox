using db from '../db/schema';

service FeedbackService @(path: 'feedback') {
    entity Feedback as projection on db.Feedback;
}
