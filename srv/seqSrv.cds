using {india.db.master} from '../db/datamodel.cds';

service Sequencesrv{
    entity EVENTS as projection on master.EVENTS;
}
