// import propTypes from 'prop-types';

export default function Student(props) {
    const studenttd = "code"
  return (
    <div className="student">
        <table>
            <thead>
                <tr>
                    <th>Name</th>
                    <th>Age</th>
                    <th>Married Status</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td>{props.name}</td>
                    <td>{props.age}</td>
                    <td className={studenttd}>{props.isMarried ? 'Married' : 'Not Married'}</td>
                </tr>
                
            </tbody>
        </table>
    </div>
  )
}
