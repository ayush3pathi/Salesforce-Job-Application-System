import { LightningElement, wire } from 'lwc';
import getCandidates from '@salesforce/apex/CandidateController.getCandidates';

const COLUMNS = [
    { label: 'Name', fieldName: 'Name' },
    { label: 'Email', fieldName: 'Email__c' },
    { label: 'Phone', fieldName: 'Phone__c' },
    { label: 'Skills', fieldName: 'Skills__c' }
];

export default class CandidateDirectory extends LightningElement {

    columns = COLUMNS;

    candidates = [];
    filteredCandidates = [];

    @wire(getCandidates)
    wiredCandidates({ data, error }) {

        if (data) {
            this.candidates = data;
            this.filteredCandidates = data;
        }

        if (error) {
            console.error(error);
        }
    }

    handleSearch(event) {

        const searchKey =
            event.target.value.toLowerCase();

        this.filteredCandidates =
            this.candidates.filter(candidate => {

                return (
                    (candidate.Name &&
                        candidate.Name.toLowerCase()
                        .includes(searchKey))

                    ||

                    (candidate.Email__c &&
                        candidate.Email__c.toLowerCase()
                        .includes(searchKey))

                    ||

                    (candidate.Skills__c &&
                        candidate.Skills__c.toLowerCase()
                        .includes(searchKey))
                );
            });
    }
}