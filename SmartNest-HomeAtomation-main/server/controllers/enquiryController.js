const jwt = require('jsonwebtoken');
const nodemailer = require('nodemailer');
const Enquiry = require('../models/Enquiry');
const Product = require('../models/Product');

// Initialize transporter
const getTransporter = () => {
  const isEmailConfigured =
    process.env.EMAIL_USER &&
    process.env.EMAIL_USER !== 'your_nodemailer_email@gmail.com' &&
    process.env.EMAIL_PASS &&
    process.env.EMAIL_PASS !== 'your_nodemailer_app_password';

  if (isEmailConfigured) {
    return nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    });
  }
  return null;
};

/**
 * @desc    Submit a new customer enquiry
 * @route   POST /api/enquiries
 * @access  Public
 */
const createEnquiry = async (req, res) => {
  try {
    const { name, phone, email, message, product } = req.body;

    if (!name || !phone || !email || !message) {
      return res.status(400).json({ success: false, message: 'Please provide all required fields (name, phone, email, message)' });
    }

    let userId = req.body.user || null;
    if (!userId && req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
      try {
        const token = req.headers.authorization.split(' ')[1];
        const decoded = jwt.verify(token, process.env.JWT_SECRET || 'smartnest_jwt_secure_key_2026_xyz');
        userId = decoded.id;
      } catch (err) {
        console.log('Soft auth check failed for enquiry creation:', err.message);
      }
    }

    // Save in DB
    const enquiry = await Enquiry.create({
      name,
      phone,
      email,
      message,
      product: product || null,
      user: userId || null
    });

    // Populate product details for the email if available
    let productDetails = 'General Inquiry';
    if (product) {
      const prod = await Product.findById(product);
      if (prod) {
        productDetails = `${prod.name} (SKU: ${prod.sku})`;
      }
    }

    // Trigger Email Notification
    const adminEmail = process.env.ADMIN_EMAIL || 'admin@smartnest.com';
    const emailSubject = `SmartNest Enquiry: New submission from ${name}`;
    const emailHtml = `
      <h3>New Customer Enquiry Submitted</h3>
      <p><strong>Customer Name:</strong> ${name}</p>
      <p><strong>Phone:</strong> ${phone}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Inquiry Type / Product:</strong> ${productDetails}</p>
      <p><strong>Message:</strong></p>
      <blockquote style="background: #f4f4f4; padding: 10px; border-left: 3px solid #002244;">
        ${message}
      </blockquote>
      <p>Please check the admin dashboard to manage and update status of this enquiry.</p>
    `;

    const transporter = getTransporter();
    if (transporter) {
      transporter.sendMail({
        from: `"SmartNest Notifications" <${process.env.EMAIL_USER}>`,
        to: adminEmail,
        subject: emailSubject,
        html: emailHtml
      }, (err, info) => {
        if (err) {
          console.error('Nodemailer failed to send email:', err.message);
        } else {
          console.log('Nodemailer notification email sent:', info.response);
        }
      });
    } else {
      console.log('--------------------------------------------------');
      console.log(`[SMTP MOCK EMAIL] Sent notification to Admin (${adminEmail})`);
      console.log(`Subject: ${emailSubject}`);
      console.log(`Content: ${emailHtml.replace(/<[^>]*>/g, '')}`);
      console.log('--------------------------------------------------');
    }

    // Return the response
    res.status(201).json({
      success: true,
      message: 'Enquiry submitted successfully',
      data: enquiry
    });
  } catch (error) {
    console.error('Error submitting enquiry:', error);
    res.status(500).json({ success: false, message: 'Server error submitting enquiry' });
  }
};

/**
 * @desc    Get all enquiries (Admin only)
 * @route   GET /api/enquiries
 * @access  Private/Admin
 */
const getEnquiries = async (req, res) => {
  try {
    const enquiries = await Enquiry.find({})
      .populate({
        path: 'product',
        select: 'name slug sku images brand',
        populate: { path: 'brand', select: 'name' }
      })
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: enquiries.length,
      data: enquiries
    });
  } catch (error) {
    console.error('Error fetching enquiries:', error);
    res.status(500).json({ success: false, message: 'Server error fetching enquiries' });
  }
};

/**
 * @desc    Update enquiry status (Admin only)
 * @route   PUT /api/enquiries/:id
 * @access  Private/Admin
 */
const updateEnquiryStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, adminMessage } = req.body;

    const validStatuses = ['Pending', 'Under Review', 'Accepted', 'Rejected', 'Completed'];
    if (!status || !validStatuses.includes(status)) {
      return res.status(400).json({ success: false, message: `Please provide a valid status (${validStatuses.join(', ')})` });
    }

    const enquiry = await Enquiry.findById(id);
    if (!enquiry) {
      return res.status(404).json({ success: false, message: 'Enquiry not found' });
    }

    const oldStatus = enquiry.status;
    enquiry.status = status;
    if (adminMessage !== undefined) {
      enquiry.adminMessage = adminMessage;
    }
    await enquiry.save();

    // Trigger Email Notification to the customer on Accept/Reject
    if (['Accepted', 'Rejected'].includes(status) && status !== oldStatus) {
      let productDetails = 'General Inquiry';
      if (enquiry.product) {
        const prod = await Product.findById(enquiry.product);
        if (prod) {
          productDetails = `${prod.name} (SKU: ${prod.sku})`;
        }
      }

      const emailSubject = `SmartNest Request Update: Your request has been ${status}`;
      const emailHtml = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; padding: 20px; border: 1px solid #e2e8f0; border-radius: 12px; background-color: #f8fafc;">
          <h2 style="color: #0f172a; border-bottom: 2px solid ${status === 'Accepted' ? '#10b981' : '#ef4444'}; padding-bottom: 10px;">
            SmartNest Request ${status}
          </h2>
          <p style="color: #334155; font-size: 16px; line-height: 1.6;">Hello ${enquiry.name},</p>
          <p style="color: #334155; font-size: 16px; line-height: 1.6;">We have processed your smart home technology request for <strong>${productDetails}</strong>.</p>
          
          <div style="background-color: #ffffff; padding: 15px; border-radius: 8px; border: 1px solid #cbd5e1; margin: 20px 0;">
            <p style="margin: 0 0 8px 0;"><strong>Request Status:</strong> <span style="color: ${status === 'Accepted' ? '#10b981' : '#ef4444'}; font-weight: bold;">${status}</span></p>
            <p style="margin: 0 0 8px 0;"><strong>Date:</strong> ${new Date().toLocaleDateString()}</p>
            <p style="margin: 0;"><strong>Remarks from Integration Specialist:</strong></p>
            <blockquote style="background: #f8fafc; padding: 10px; border-left: 3px solid #c59d75; margin: 5px 0 0 0; font-style: italic; color: #475569;">
              ${adminMessage || 'Your request is approved. Our installation engineers will contact you shortly to schedule an onsite technology review.'}
            </blockquote>
          </div>
          
          <p style="color: #334155; font-size: 14px; line-height: 1.6;">To monitor active schedules, edit your wishlist, or view past entries, log in and visit your Customer Dashboard.</p>
          <p style="color: #64748b; font-size: 12px; margin-top: 30px; border-top: 1px solid #cbd5e1; padding-top: 10px;">This is an automated request update from SmartNest Notifications.</p>
        </div>
      `;

      const transporter = getTransporter();
      if (transporter) {
        transporter.sendMail({
          from: `"SmartNest Notifications" <${process.env.EMAIL_USER}>`,
          to: enquiry.email,
          subject: emailSubject,
          html: emailHtml
        }, (err, info) => {
          if (err) {
            console.error('Nodemailer status update email failed:', err.message);
          } else {
            console.log('Nodemailer status update email sent:', info.response);
          }
        });
      } else {
        console.log('--------------------------------------------------');
        console.log(`[SMTP MOCK EMAIL] Sent status update to User (${enquiry.email})`);
        console.log(`Subject: ${emailSubject}`);
        console.log(`Content: ${emailHtml.replace(/<[^>]*>/g, '')}`);
        console.log('--------------------------------------------------');
      }
    }

    res.status(200).json({
      success: true,
      message: 'Enquiry status updated successfully',
      data: enquiry
    });
  } catch (error) {
    console.error('Error updating enquiry status:', error);
    res.status(500).json({ success: false, message: 'Server error updating enquiry status' });
  }
};

module.exports = {
  createEnquiry,
  getEnquiries,
  updateEnquiryStatus
};
