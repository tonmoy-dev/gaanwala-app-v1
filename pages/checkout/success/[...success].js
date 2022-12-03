import { useRouter } from 'next/router';

export default function Success() {
  const router = useRouter();
  const transactionId = router?.query?.success || '';

    return (
        <>
                <div className="">
                  <div className="card-body text-center">
                    <h5 className="card-title">YAY!</h5>
                    <p className="card-text">Payment succesfully done! <br/>
                      Your payment transaction id is {transactionId} </p>
                    <p className="card-text"><small className="text-muted">payment received.</small></p>
                  </div>
                </div>
        </>
    )
}
