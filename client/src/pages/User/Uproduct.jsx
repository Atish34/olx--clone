import React, { useEffect, useState } from 'react'
import { Button, Card, Col, Container, Form, Row, Spinner } from 'react-bootstrap'
import { useFormik } from 'formik'
import { clsx } from 'clsx';
import * as yup from 'yup'
import { toast } from 'react-toastify';
import { useAddUserProductMutation, useDeleteUserProductMutation, useGetUserProductQuery, useUpdateUserProductMutation } from '../../redux/apis/userApi';
import { useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';

const Uproduct = () => {

    const [newProductImg, setNewProductImg] = useState(false)
    const [remove, setRemove] = useState([])
    const [preview, setPreview] = useState([])
    const { data } = useGetUserProductQuery(
        
    )
    const [addPro, { isSuccess, isLoading }] = useAddUserProductMutation()
    const [updatePro, { isSuccess: updateProSuccess, isLoading: isLoadingUpdate }] = useUpdateUserProductMutation()
    const [deletePro, { isSuccess: deleteProSuccess, isLoading: isLoadingDelete }] = useDeleteUserProductMutation()
    const [selectedProduct, setSelectedProduct] = useState()

    const  userId  = useSelector(state => state.auth.user.userId)
    

    const filteredProducts = data && data.result.filter((item) => item.user === userId);
    

    const formik = useFormik({
        enableReinitialize: true,
        initialValues: {
            name: selectedProduct ? selectedProduct.name : "",
            price: selectedProduct ? selectedProduct.price : "",
            description: selectedProduct ? selectedProduct.description : "",
            productImg: selectedProduct ? selectedProduct.productImg : "",
            quantity: selectedProduct ? selectedProduct.quantity : "",
        },
        validationSchema: yup.object({
            name: yup.string().required("Enter Name"),
            price: yup.string().required("Enter price"),
            description: yup.string().required("Enter description"),
            // productImg: yup.string().required("Enter Image"),
            quantity: yup.string().required("Enter quantity"),
        }),
        onSubmit: (values, { resetForm }) => {

            if (selectedProduct) {
                const fd = new FormData
                for (const key in values) {
                    if (key !== 'productImg') {
                        fd.append(key, values[key])
                    }
                }
                for (const item of remove) {
                    fd.append("remove", item)
                }
                for (const item of values.productImg) {
                    fd.append("productImg", item)
                }
                updatePro({ _id: selectedProduct._id, fd })
                setSelectedProduct(null)
            } else {
                // console.log(values)
                const fd = new FormData
                for (const key in values) {
                    if (key !== 'productImg') {
                        fd.append(key, values[key])
                    }
                }
                for (const item of values.productImg) {
                    fd.append("productImg", item)
                }
                addPro(fd)
            }
            setPreview([])
            resetForm()
        }
    })

    const handleClasses = key => clsx({
        'form-control my-2': true,
        "is-invalid": formik.touched[key] && formik.errors[key],
        "is-valid": formik.touched[key] && !formik.errors[key],
    })

    useEffect(() => {
        if (isSuccess) {
            toast.success("product create success")
        }
    }, [isSuccess])
    return <>
        <Container>
            {
                isLoading || isLoadingDelete || isLoadingUpdate
                    ? <>Please wait...<Spinner></Spinner></>
                    : <Card>
                        <Card.Header> Proctuct Detail</Card.Header>
                        <Card.Body>
                            <Form onSubmit={formik.handleSubmit}>
                                <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
                                    <Form.Control
                                        {...formik.getFieldProps('name')}
                                        className={handleClasses('name')}
                                        type="text"
                                        placeholder="Enter Product" />
                                    <span className='invalid-feedback'>{formik.errors.name}</span>

                                    <Form.Control
                                        {...formik.getFieldProps('price')}
                                        className={handleClasses('price')}
                                        type="number"
                                        placeholder="Enter price" />
                                    <span className='invalid-feedback'>{formik.errors.price}</span>

                                    <Form.Control
                                        {...formik.getFieldProps('description')}
                                        className={handleClasses('description')}
                                        type="text"
                                        placeholder="Enter description" />
                                    <span className='invalid-feedback'>{formik.errors.description}</span>

                                    {
                                        selectedProduct
                                            ? <>
                                                {
                                                    selectedProduct.productImg.map(item => <div>


                                                        <div
                                                            className={`${remove.includes(item) && "border border-danger my-2"} d-flex align-items-center justify-content-between px-4`}>
                                                            <img src={item} height={100}
                                                                className='me-2 rounded-3' />
                                                            {
                                                                remove.includes(item)
                                                                    ? <Button variant='dark'
                                                                        onClick={e => setRemove(remove.filter(r => r !== item))}
                                                                    >Cancel</Button>
                                                                    : <Button onClick={e => {
                                                                        if (!remove.includes(item)) {
                                                                            setRemove([...remove, item])
                                                                        }
                                                                    }}>Remove</Button>
                                                            }
                                                        </div>

                                                    </div>)
                                                }
                                                {
                                                    newProductImg
                                                        ? <>
                                                            <Form.Control
                                                                className={handleClasses('productImg')}
                                                                type="file"
                                                                multiple
                                                                onChange={e => {
                                                                    const x = []
                                                                    for (const item of e.target.files) {
                                                                        x.push(URL.createObjectURL(item))
                                                                    }
                                                                    formik.setFieldValue("productImg", e.target.files)
                                                                    setPreview(x)
                                                                }}
                                                                placeholder="Enter new productImg" />
                                                            <Button
                                                                onClick={e => setNewProductImg(null)}
                                                                className='me-2'
                                                            >Cancel</Button>

                                                        </>
                                                        : <Button
                                                            onClick={e => setNewProductImg(true)}
                                                            className='me-2'
                                                        >Add new Image</Button>

                                                }
                                            </>
                                            : <>
                                                <Form.Control
                                                    className={handleClasses('productImg')}
                                                    type="file"
                                                    multiple
                                                    onChange={e => {
                                                        const x = []
                                                        for (const item of e.target.files) {
                                                            x.push(URL.createObjectURL(item))
                                                        }
                                                        formik.setFieldValue("productImg", e.target.files)
                                                        setPreview(x)
                                                    }}
                                                    placeholder="Enter productImg" />
                                                {
                                                    preview.map(item => <img src={item} height={50} />)
                                                }
                                            </>
                                    }

                                    <Form.Control
                                        {...formik.getFieldProps('quantity')}
                                        className={handleClasses('quantity')}
                                        type="number"
                                        placeholder="Enter quantity" />
                                    <span className='invalid-feedback'>{formik.errors.quantity}</span>
                                    {
                                        selectedProduct
                                            ? <>
                                                <Button className='w-100 mb-2' variant='warning' type="submit">Update product</Button>
                                                <Button className='w-100' variant='outline-dark' type="button" onClick={e => setSelectedProduct(null)}>Cancel</Button>

                                            </>
                                            : <Button variant='info' type="submit">Add product</Button>
                                    }
                                </Form.Group>
                            </Form>
                        </Card.Body>
                    </Card>
            }
        </Container>
        <Container>
            <Row>
                <Col>
                    <Card>
                        <Card.Header>All Products</Card.Header>
                        <Card.Body>
                            {
                                filteredProducts && <table className="table table-striped table-hover">
                                <thead>
                                    <tr>
                                        <th scope="col">name</th>
                                        <th scope="col">price</th>
                                        <th scope="col">description</th>
                                        <th scope="col">productImg</th>
                                        <th scope="col">quantity</th>
                                        <th scope="col">actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {
                                        filteredProducts.map(item => <tr key={item._id}>
                                            <td>{item.name}</td>
                                            <td>{item.price}</td>
                                            <td>{item.description}</td>
                                            <td><img src={item.productImg} height={50} className='mx-2 rounded' /></td>
                                            <td>{item.quantity}</td>
                                            <td>
                                                <Button className='me-2' variant='warning' onClick={e => setSelectedProduct(item)}>Edit</Button>
                                                <Button className='me-2' variant='danger' onClick={() => deletePro(item._id)} >Delete</Button>
                                            </td>
                                        </tr>)
                                    }
                                </tbody>
                            </table>
                            }
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    </>
}

export default Uproduct