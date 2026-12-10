// Test-only child process: receives a test-owned SQLite snapshot and known account ID.
const {BillingRuntime}=require('../src/billing-runtime');
const {CancellationJournal}=require('../src/cancellation-journal');
(async()=>{const runtime=new BillingRuntime(process.argv[2]);try{await runtime.initialize();
 const rows=await new CancellationJournal(runtime,Date.now).history({accountId:process.argv[3],actorSubject:'test-process-reader'});
 console.log('COMMAND_PROCESS_RESULT '+JSON.stringify(rows));
}finally{await runtime.close();}})().catch(error=>{console.error(error.message);process.exitCode=1;});
