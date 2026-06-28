public with sharing class CandidateApplicationController {

    @AuraEnabled(cacheable=true)
    public static List<Job_Opening__c> getJobOpenings() {

        return [
            SELECT Id, Name
            FROM Job_Opening__c
            ORDER BY Name
        ];
    }

    @AuraEnabled
    public static String submitApplication(
        String firstName,
        String lastName,
        String email,
        String phone,
        String skills,
        Decimal experience,
        String jobOpeningId
    ) {

        try {

            Job_Opening__c selectedJob = [
                SELECT Id, Name
                FROM Job_Opening__c
                WHERE Id = :jobOpeningId
                LIMIT 1
            ];

            Candidate__c candidate = new Candidate__c();

            candidate.Name = firstName + ' ' + lastName;
            candidate.First_Name__c = firstName;
            candidate.Last_Name__c = lastName;
            candidate.Email__c = email;
            candidate.Phone__c = phone;
            candidate.Skills__c = skills;
            candidate.Experience__c = experience;
            candidate.Applied_For__c = selectedJob.Name;
            candidate.Status__c = 'Applied';

            insert candidate;

            Job_Application__c application = new Job_Application__c();

            application.Name = candidate.Name + ' Application';
            application.Candidate__c = candidate.Id;
            application.Job_Opening__c = selectedJob.Id;
            application.Application_Date__c = Date.today();
            application.Status__c = 'Applied';

            insert application;

            return 'SUCCESS';

        } catch (Exception e) {

            throw new AuraHandledException(
                'Submission Failed: ' + e.getMessage()
            );
        }
    }
}