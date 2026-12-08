# PHP + Apache like Hostinger's, with .htaccess honored.
FROM php:8.3-apache
RUN a2enmod rewrite headers \
 && sed -i 's/AllowOverride None/AllowOverride All/' /etc/apache2/apache2.conf
