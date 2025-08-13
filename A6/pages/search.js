import { useForm } from 'react-hook-form';
import { useRouter } from 'next/router';
import { Form, Button, Row, Col } from 'react-bootstrap';
import { searchHistoryAtom } from '../store';
import { useAtom } from 'jotai';
import { addToHistory } from '../lib/userData';

export default function AdvancedSearch() {
  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: {
      searchBy: 'title',
      isOnView: false,
      isHighlight: false
    }
  });
  const router = useRouter();
  const [, setSearchHistory] = useAtom(searchHistoryAtom);

  async function submitForm(data) {
    let queryString = `searchBy=${data.searchBy}`;

    if (data.geoLocation) queryString += `&geoLocation=${encodeURIComponent(data.geoLocation)}`;
    if (data.medium)      queryString += `&medium=${encodeURIComponent(data.medium)}`;

    queryString += `&isOnView=${data.isOnView}`;
    queryString += `&isHighlight=${data.isHighlight}`;
    queryString += `&q=${encodeURIComponent(data.q)}`;

    setSearchHistory(await addToHistory(queryString));

    router.push(`/artwork?${queryString}`);
  }

  return (
    <>
      <Form onSubmit={handleSubmit(submitForm)}>
        <br />
        <Form.Group className="mb-4">
          <Form.Label>Search Query</Form.Label>
          <Form.Control
            type="text"
            {...register("q", { required: true })}
            className={errors.q ? "is-invalid" : ""}
          />
        </Form.Group>

        <Row className="mb-3">
          <Col md>
            <Form.Group>
              <Form.Label>Search By</Form.Label>
              <Form.Select {...register("searchBy")}>
                <option value="title">Title</option>
                <option value="tags">Tags</option>
                <option value="artistOrCulture">Artist or Culture</option>
              </Form.Select>
            </Form.Group>
          </Col>

          <Col md>
            <Form.Group>
              <Form.Label>Geo Location</Form.Label>
              <Form.Control type="text" {...register("geoLocation")} />
              <Form.Text className="text-muted">
                Case Sensitive String (ie {"\"Europe\""}, {"\"France\""}, {"\"Paris\""}, {"\"China\""}, {"\"New York\""}, etc.),
  with multiple values separated by the | operator
              </Form.Text>
            </Form.Group>
          </Col>

          <Col md>
            <Form.Group>
              <Form.Label>Medium</Form.Label>
              <Form.Control type="text" {...register("medium")} />
              <Form.Text className="text-muted">
                Case Sensitive String (ie: {"\"Ceramics\""}, {"\"Furniture\""}, {"\"Paintings\""}, {"\"Sculpture\""}, {"\"Textiles\""}, etc.),
      with multiple values separated by the | operator
              </Form.Text>
            </Form.Group>
          </Col>
        </Row>

        <Form.Group className="mb-4">
          <Form.Check type="checkbox" label="Highlighted" {...register("isHighlight")} />
          <Form.Check type="checkbox" label="Currently on View" {...register("isOnView")} />
        </Form.Group>

        <Button variant="primary" type="submit">Submit</Button>
      </Form>
    </>
  );
}
