public with sharing class CandidateController {

    @AuraEnabled(cacheable=true)
    public static List<Candidate__c> getCandidates() {
        return [
            SELECT Id,
                   Name,
                   Email__c,
                   Phone__c,
                   Skills__c
            FROM Candidate__c
            ORDER BY CreatedDate DESC
        ];
    }
}