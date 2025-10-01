import React from 'react'; 

function ImportantLinks() {
  const links = [
    { title: "Indian Government Portal", url: "https://www.india.gov.in/" },
    { title: "National Information Center", url: "https://www.nic.in/" },
    { title: "My Government Website", url: "https://www.mygov.in/" },
    { title: "Chhattisgarh Panchayat Website", url: "https://prd.cg.gov.in/" },
    { title: "Panchayat Guidelines", url: "https://dpcg.cgstate.gov.in/actsrules.aspx" },
  ];

  return (
    <div className="important-links mt-4">
      <h4>Important Links</h4>
      <div className="table-responsive">
        <table className="table table-bordered table-striped">
          <thead className="table-dark">
            <tr>
              <th scope="col">#</th>
              <th scope="col">Link Title</th>
              <th scope="col">URL</th>
            </tr>
          </thead>
          <tbody>
            {links.map((link, index) => (
              <tr key={index}>
                <td>{index + 1}</td>
                <td><a href={link.url} className="text-decoration-none" target="_blank" rel="noopener noreferrer">{link.title}</a></td>
                <td><a href={link.url} className="text-decoration-none" target="_blank" rel="noopener noreferrer">{link.url}</a></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ImportantLinks;
